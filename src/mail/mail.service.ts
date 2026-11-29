import { Injectable, InternalServerErrorException, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

const RESEND_ENDPOINT = 'https://api.resend.com/emails';
// Địa chỉ gửi mặc định của Resend cho tài khoản chưa xác thực domain
const DEFAULT_FROM = 'StoryBubble <onboarding@resend.dev>';

@Injectable()
export class MailService {
  private readonly logger = new Logger(MailService.name);

  constructor(private readonly configService: ConfigService) {}

  async sendPasswordResetEmail(to: string, resetLink: string) {
    const apiKey = this.configService.get<string>('RESEND_API_KEY')?.trim();

    // Chưa cấu hình email: in link ra console để vẫn thử được luồng ở máy local
    if (!apiKey) {
      this.logger.warn(
        `Chưa cấu hình RESEND_API_KEY. Link đặt lại mật khẩu cho ${to}: ${resetLink}`,
      );
      return;
    }

    const from = this.configService.get<string>('MAIL_FROM')?.trim() || DEFAULT_FROM;

    const response = await fetch(RESEND_ENDPOINT, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: [to],
        subject: 'Đặt lại mật khẩu StoryBubble',
        html: buildPasswordResetEmail(resetLink),
      }),
    });

    if (!response.ok) {
      const detail = await response.text().catch(() => '');
      this.logger.error(
        `Gửi email đặt lại mật khẩu thất bại (${response.status}): ${detail}`,
      );
      throw new InternalServerErrorException('Không gửi được email đặt lại mật khẩu');
    }
  }
}

const buildPasswordResetEmail = (resetLink: string) => `
  <div style="margin:0;padding:24px;background:#f0f0e0;font-family:Arial,Helvetica,sans-serif;color:#3e481d">
    <div style="max-width:520px;margin:0 auto;background:#ffffff;border:1px solid #dce3ce;border-radius:18px;padding:28px">
      <p style="margin:0 0 6px;font-size:11px;letter-spacing:0.18em;text-transform:uppercase;color:#5a6b2a">
        StoryBubble
      </p>
      <h1 style="margin:0 0 14px;font-size:22px;line-height:1.3">Đặt lại mật khẩu</h1>
      <p style="margin:0 0 18px;font-size:14px;line-height:1.7;color:#5a6b2a">
        Bạn (hoặc ai đó) đã yêu cầu đặt lại mật khẩu cho tài khoản này. Bấm nút bên dưới để
        chọn mật khẩu mới. Link chỉ dùng được một lần và hết hạn sau 30 phút.
      </p>
      <p style="margin:0 0 20px">
        <a href="${resetLink}" style="display:inline-block;padding:12px 26px;border-radius:999px;background:#3e481d;color:#ffffff;font-size:14px;font-weight:bold;text-decoration:none">
          Đặt lại mật khẩu
        </a>
      </p>
      <p style="margin:0 0 6px;font-size:12px;line-height:1.6;color:#5a6b2a">
        Nếu nút không mở được, dán link này vào trình duyệt:
      </p>
      <p style="margin:0 0 18px;font-size:12px;line-height:1.6;word-break:break-all;color:#3e481d">
        ${resetLink}
      </p>
      <p style="margin:0;padding-top:14px;border-top:1px solid #dce3ce;font-size:12px;line-height:1.6;color:#5a6b2a">
        Không nhận ra yêu cầu này? Bạn có thể bỏ qua email, mật khẩu hiện tại vẫn giữ nguyên.
      </p>
    </div>
  </div>
`;
