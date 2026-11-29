import {
  BadGatewayException,
  Injectable,
  Logger,
} from '@nestjs/common';
import { createSign } from 'node:crypto';

const TOKEN_URL = 'https://oauth2.googleapis.com/token';
const DATA_API_URL = 'https://analyticsdata.googleapis.com/v1beta';
const SCOPE = 'https://www.googleapis.com/auth/analytics.readonly';
// GA4 Data API có hạn mức, cache ngắn để bấm qua lại tab không gọi liên tục
const CACHE_TTL_MS = 60_000;
const ALLOWED_RANGES = [7, 28, 90] as const;
// GA4 trả ngày theo múi giờ của property, không theo UTC của server
const PROPERTY_TIME_ZONE = 'Asia/Ho_Chi_Minh';

type RangeDays = (typeof ALLOWED_RANGES)[number];

interface Ga4Row {
  dimensionValues?: { value?: string }[];
  metricValues?: { value?: string }[];
}

interface Ga4ReportResponse {
  rows?: Ga4Row[];
  totals?: Ga4Row[];
  rowCount?: number;
}

interface GoogleTokenResponse {
  access_token?: string;
  expires_in?: number;
  error?: string;
  error_description?: string;
}

export interface Ga4DailyPoint {
  date: string;
  pageViews: number;
  activeUsers: number;
}

export interface Ga4TopPage {
  path: string;
  pageViews: number;
}

export interface Ga4TopSource {
  source: string;
  sessions: number;
}

export interface Ga4Overview {
  configured: boolean;
  message?: string;
  days: number;
  range: { from: string; to: string };
  realtimeUsers: number | null;
  totals: {
    activeUsers: number;
    newUsers: number;
    pageViews: number;
    sessions: number;
    averageSessionDuration: number;
    engagementRate: number;
  };
  daily: Ga4DailyPoint[];
  topPages: Ga4TopPage[];
  topSources: Ga4TopSource[];
  updatedAt: string;
}

// .env có thể bọc key trong nháy kép và dùng "\n" thay cho xuống dòng thật
function normalizePrivateKey(raw: string): string {
  let key = raw.trim();

  if (
    (key.startsWith('"') && key.endsWith('"')) ||
    (key.startsWith("'") && key.endsWith("'"))
  ) {
    key = key.slice(1, -1);
  }

  return key.replace(/\\n/g, '\n').trim();
}

function toNumber(value: string | undefined): number {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
}

const gaDateFormatter = new Intl.DateTimeFormat('en-US', {
  timeZone: PROPERTY_TIME_ZONE,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
});

function formatGaDate(date: Date): string {
  const parts = gaDateFormatter.formatToParts(date);
  const pick = (type: string) =>
    parts.find((part) => part.type === type)?.value ?? '';

  return `${pick('year')}${pick('month')}${pick('day')}`;
}

@Injectable()
export class AnalyticsService {
  private readonly logger = new Logger(AnalyticsService.name);
  private readonly cache = new Map<
    number,
    { cachedAt: number; value: Ga4Overview }
  >();
  private cachedToken: { token: string; expiresAt: number } | null = null;

  async getOverview(days: number): Promise<Ga4Overview> {
    const rangeDays = this.normalizeRange(days);
    const cached = this.cache.get(rangeDays);
    if (cached && Date.now() - cached.cachedAt < CACHE_TTL_MS) {
      return cached.value;
    }

    const propertyId = (process.env.GA4_PROPERTY_ID ?? '').trim();
    const clientEmail = (process.env.GA4_CLIENT_EMAIL ?? '').trim();
    const privateKey = normalizePrivateKey(process.env.GA4_PRIVATE_KEY ?? '');
    const configured = Boolean(propertyId && clientEmail && privateKey);

    const range = this.buildRange(rangeDays);

    if (!configured) {
      return {
        configured: false,
        message:
          'Chưa cấu hình GA4_PROPERTY_ID, GA4_CLIENT_EMAIL và GA4_PRIVATE_KEY trong file .env của backend.',
        days: rangeDays,
        range,
        realtimeUsers: null,
        totals: {
          activeUsers: 0,
          newUsers: 0,
          pageViews: 0,
          sessions: 0,
          averageSessionDuration: 0,
          engagementRate: 0,
        },
        daily: [],
        topPages: [],
        topSources: [],
        updatedAt: new Date().toISOString(),
      };
    }

    try {
      const accessToken = await this.getAccessToken(clientEmail, privateKey);

      // "NdaysAgo" tính cả hôm nay, nên lùi days - 1 để khớp số cột trên biểu đồ
      const dateRanges = [
        { startDate: `${rangeDays - 1}daysAgo`, endDate: 'today' },
      ];

      const [totalsReport, dailyReport, pagesReport, sourcesReport, realtimeReport] =
        await Promise.all([
          this.runReport(propertyId, accessToken, {
            dateRanges,
            metrics: [
              { name: 'activeUsers' },
              { name: 'newUsers' },
              { name: 'screenPageViews' },
              { name: 'sessions' },
              { name: 'averageSessionDuration' },
              { name: 'engagementRate' },
            ],
          }),
          this.runReport(propertyId, accessToken, {
            dateRanges,
            dimensions: [{ name: 'date' }],
            metrics: [{ name: 'screenPageViews' }, { name: 'activeUsers' }],
            orderBys: [{ dimension: { dimensionName: 'date' } }],
            limit: '100',
          }),
          this.runReport(propertyId, accessToken, {
            dateRanges,
            dimensions: [{ name: 'pagePath' }],
            metrics: [{ name: 'screenPageViews' }],
            orderBys: [{ metric: { metricName: 'screenPageViews' }, desc: true }],
            limit: '8',
          }),
          this.runReport(propertyId, accessToken, {
            dateRanges,
            dimensions: [{ name: 'sessionSource' }],
            metrics: [{ name: 'sessions' }],
            orderBys: [{ metric: { metricName: 'sessions' }, desc: true }],
            limit: '6',
          }),
          this.runRealtimeReport(propertyId, accessToken),
        ]);

      const totalsRow = totalsReport.totals?.[0] ?? totalsReport.rows?.[0];
      const totalsMetrics = totalsRow?.metricValues ?? [];
      const daily = this.buildDailySeries(dailyReport, rangeDays);
      const realtimeRow = realtimeReport.rows?.[0];

      const overview: Ga4Overview = {
        configured: true,
        days: rangeDays,
        range,
        realtimeUsers: realtimeRow
          ? toNumber(realtimeRow.metricValues?.[0]?.value)
          : 0,
        totals: {
          activeUsers: toNumber(totalsMetrics[0]?.value),
          newUsers: toNumber(totalsMetrics[1]?.value),
          pageViews: toNumber(totalsMetrics[2]?.value),
          sessions: toNumber(totalsMetrics[3]?.value),
          averageSessionDuration: Math.round(
            toNumber(totalsMetrics[4]?.value),
          ),
          engagementRate: toNumber(totalsMetrics[5]?.value),
        },
        daily,
        topPages: (pagesReport.rows ?? [])
          .map((row) => ({
            path: row.dimensionValues?.[0]?.value || '(không rõ)',
            pageViews: toNumber(row.metricValues?.[0]?.value),
          }))
          .filter((page) => page.pageViews > 0),
        topSources: (sourcesReport.rows ?? [])
          .map((row) => ({
            source: row.dimensionValues?.[0]?.value || '(direct)',
            sessions: toNumber(row.metricValues?.[0]?.value),
          }))
          .filter((source) => source.sessions > 0),
        updatedAt: new Date().toISOString(),
      };

      this.cache.set(rangeDays, { cachedAt: Date.now(), value: overview });
      return overview;
    } catch (error) {
      const detail = error instanceof Error ? error.message : String(error);
      this.logger.error(`Không đọc được GA4 Data API: ${detail}`);
      throw new BadGatewayException(
        `Không lấy được số liệu GA4. Kiểm tra GA4_PROPERTY_ID và cấp quyền Viewer cho ${clientEmail} trong GA4 (Admin → Property access management); đồng thời bật Google Analytics Data API cho project của service account.`,
      );
    }
  }

  private normalizeRange(days: number): RangeDays {
    return (ALLOWED_RANGES as readonly number[]).includes(days)
      ? (days as RangeDays)
      : 7;
  }

  private buildRange(days: number) {
    const to = new Date();
    const from = new Date(to.getTime() - (days - 1) * 24 * 60 * 60 * 1000);

    return { from: formatGaDate(from), to: formatGaDate(to) };
  }

  // GA4 chỉ trả về ngày có dữ liệu; bù các ngày trống để biểu đồ liền mạch
  private buildDailySeries(
    report: Ga4ReportResponse,
    days: number,
  ): Ga4DailyPoint[] {
    const byDate = new Map<string, Ga4DailyPoint>();

    for (const row of report.rows ?? []) {
      const date = row.dimensionValues?.[0]?.value;
      if (!date) continue;

      byDate.set(date, {
        date,
        pageViews: toNumber(row.metricValues?.[0]?.value),
        activeUsers: toNumber(row.metricValues?.[1]?.value),
      });
    }

    const series: Ga4DailyPoint[] = [];
    const today = new Date();

    for (let offset = days - 1; offset >= 0; offset -= 1) {
      const day = new Date(today.getTime() - offset * 24 * 60 * 60 * 1000);
      const key = formatGaDate(day);
      series.push(byDate.get(key) ?? { date: key, pageViews: 0, activeUsers: 0 });
    }

    return series;
  }

  private async getAccessToken(
    clientEmail: string,
    privateKey: string,
  ): Promise<string> {
    if (this.cachedToken && this.cachedToken.expiresAt > Date.now() + 60_000) {
      return this.cachedToken.token;
    }

    const issuedAt = Math.floor(Date.now() / 1000);
    const header = this.base64Url({ alg: 'RS256', typ: 'JWT' });
    const payload = this.base64Url({
      iss: clientEmail,
      scope: SCOPE,
      aud: TOKEN_URL,
      iat: issuedAt,
      exp: issuedAt + 3600,
    });
    const unsignedToken = `${header}.${payload}`;
    const signature = createSign('RSA-SHA256')
      .update(unsignedToken)
      .sign(privateKey)
      .toString('base64url');
    const assertion = `${unsignedToken}.${signature}`;

    const response = await fetch(TOKEN_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
        assertion,
      }),
    });

    const data = (await response.json().catch(() => ({}))) as GoogleTokenResponse;

    if (!response.ok || !data.access_token) {
      throw new Error(
        data.error_description ?? data.error ?? `token HTTP ${response.status}`,
      );
    }

    const expiresIn = data.expires_in ?? 3600;
    this.cachedToken = {
      token: data.access_token,
      expiresAt: Date.now() + expiresIn * 1000,
    };

    return data.access_token;
  }

  private async runReport(
    propertyId: string,
    accessToken: string,
    body: Record<string, unknown>,
  ): Promise<Ga4ReportResponse> {
    const url = `${DATA_API_URL}/properties/${encodeURIComponent(propertyId)}:runReport`;

    return this.callDataApi<Ga4ReportResponse>(url, accessToken, body);
  }

  private async runRealtimeReport(
    propertyId: string,
    accessToken: string,
  ): Promise<Ga4ReportResponse> {
    const url = `${DATA_API_URL}/properties/${encodeURIComponent(propertyId)}:runRealtimeReport`;

    return this.callDataApi<Ga4ReportResponse>(url, accessToken, {
      metrics: [{ name: 'activeUsers' }],
    });
  }

  private async callDataApi<T>(
    url: string,
    accessToken: string,
    body: Record<string, unknown>,
  ): Promise<T> {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      const detail = await response.text().catch(() => '');
      throw new Error(`GA4 HTTP ${response.status} ${detail.slice(0, 300)}`);
    }

    return (await response.json()) as T;
  }

  private base64Url(value: unknown): string {
    return Buffer.from(JSON.stringify(value)).toString('base64url');
  }
}
