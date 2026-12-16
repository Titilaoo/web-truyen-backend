# Cấu trúc & luồng hoạt động — Web truyện

Tài liệu mô tả dự án full-stack gồm **Next.js frontend** và **NestJS + Prisma + MySQL backend**, kèm sơ đồ Mermaid cho các luồng chính và các API hiện có.

- Frontend: `web-truyen` — Next.js 16, React 19, Tailwind CSS 4, Redux Toolkit, TanStack Query
- Backend: `web-truyen-backend` — NestJS, Prisma, MySQL/MariaDB
- API prefix: `/api`, backend port `4000`
- Frontend dev: `http://localhost:3000`

> Cập nhật gần đây: bổ sung nhóm **Reports**, thông báo chương mới cho người lưu truyện, panel thông báo nổi dưới nút chuông, quy tắc xoá chương không làm đổi `last_updated` của truyện, luồng **quên / đặt lại mật khẩu** qua email Resend, và **cổng mật khẩu `/gate`** (mục 20).

---

## 0. Cấu trúc tổng thể dự án

```mermaid
flowchart TB
  ROOT["Web-comic"]

  subgraph FE["web-truyen — Next.js"]
    direction TB
    APPDIR["src/app<br/>App Router / pages"]
    COMP["src/components<br/>layout, story, auth"]
    FEAT["src/features<br/>logic theo domain"]
    LIBCLIENT["src/lib/api<br/>axios client + API modules"]
    STATE["src/redux<br/>auth state"]
    QUERY["src/providers<br/>React Query"]
    TYPES["src/types"]
  end

  subgraph BE["web-truyen-backend — NestJS"]
    direction TB
    MAIN["src/main.ts<br/>prefix /api, CORS, pipes"]
    MODULES["Feature modules<br/>auth, users, stories, chapters,<br/>comments, ratings, bookmarks,<br/>history, notifications, genres, reports"]
    COMMON["src/common<br/>guards, filters, interceptors, DTO"]
    PRISMA["src/prisma<br/>PrismaService"]
    SCHEMA["prisma/schema.prisma"]
  end

  DB[("MySQL / MariaDB<br/>webcomic")]

  ROOT --> FE
  ROOT --> BE
  APPDIR --> COMP
  APPDIR --> FEAT
  COMP --> LIBCLIENT
  APPDIR --> STATE
  COMP --> QUERY
  LIBCLIENT -->|"HTTP /api"| MAIN
  MAIN --> MODULES
  MODULES --> COMMON
  MODULES --> PRISMA
  PRISMA --> DB
  SCHEMA -.->|"prisma generate"| PRISMA
  LIBCLIENT -.->|"shared response types"| TYPES
```

### Cấu trúc thư mục backend

```text
web-truyen-backend/
├─ prisma/
│  └─ schema.prisma
├─ src/
│  ├─ main.ts
│  ├─ app.module.ts
│  ├─ auth/           đăng ký, đăng nhập, refresh, logout, quên / đặt lại mật khẩu, JWT
│  ├─ user/           quản lý người dùng, hồ sơ, mật khẩu
│  ├─ stories/        truyện, lọc, thể loại, lượt xem
│  ├─ chapters/       chương, đọc chương, thông báo chương mới
│  ├─ comments/       bình luận, trả lời, kiểm duyệt
│  ├─ ratings/        đánh giá 1–5
│  ├─ bookmarks/      lưu truyện / theo dõi
│  ├─ history/        lịch sử đọc
│  ├─ notifications/  thông báo, chưa đọc, broadcast
│  ├─ genres/         thể loại
│  ├─ reports/        báo cáo chương / bình luận
│  ├─ mail/           gửi email giao dịch qua Resend
│  ├─ common/         guard, filter, interceptor, DTO dùng chung
│  ├─ prisma/         kết nối DB
│  └─ generated/      Prisma client được sinh tự động
└─ struct.md
```

### Cấu trúc thư mục frontend

```text
web-truyen/
├─ src/
│  ├─ app/
│  │  ├─ page.tsx                     trang chủ
│  │  ├─ browse/                      duyệt / tìm truyện
│  │  ├─ novels/                      truyện chữ
│  │  ├─ story/[slug]/                chi tiết truyện
│  │  ├─ chapter/[id]/                trang đọc
│  │  ├─ profile/                     hồ sơ, tủ sách, lịch sử
│  │  ├─ notifications/               danh sách thông báo đầy đủ
│  │  ├─ gate/                        cổng mật khẩu (trò ném bóng vào rổ)
│  │  ├─ api/gate/                    cấp mã thử thách + nhận mật khẩu
│  │  ├─ login/ register/ about/
│  │  ├─ forgot-password/ reset-password/   quên & đặt lại mật khẩu
│  │  └─ admin/
│  │     ├─ login/
│  │     ├─ dashboard/                quản trị tổng hợp
│  │     └─ stories/                  danh sách, tạo, sửa truyện
│  ├─ components/
│  │  ├─ layout/
│  │  │  ├─ Header.tsx                header + nút chuông
│  │  │  ├─ NotificationBell.tsx      panel thông báo nổi
│  │  │  ├─ MainLayout.tsx
│  │  │  └─ Footer.tsx
│  │  ├─ auth/
│  │  ├─ gate/
│  │  │  ├─ BasketballGate.tsx        sân bóng, kéo thả ném số vào rổ
│  │  │  └─ gate.module.css
│  │  └─ story/
│  ├─ features/                       tìm kiếm, lọc, đọc comic
│  ├─ lib/api/
│  │  ├─ client.ts                    axios + refresh token
│  │  ├─ index.ts                     module API theo domain
│  │  ├─ types.ts                     kiểu response backend
│  │  ├─ mappers.ts
│  │  └─ server.ts                    fetch phía server component
│  ├─ proxy.ts                        middleware chặn toàn site khi chưa qua cổng
│  ├─ lib/gate.ts                     ký / kiểm cookie cổng, mã thử thách
│  ├─ providers/                      Redux Provider, React Query Provider
│  ├─ redux/                          auth slice + store
│  ├─ hooks/                          typed Redux hooks
│  └─ types/                          kiểu dữ liệu UI
└─ package.json
```

---

## 1. Kiến trúc xử lý request

```mermaid
flowchart LR
  Client["Next.js frontend"]

  subgraph Nest["NestJS server — /api, port 4000"]
    VP["ValidationPipe<br/>whitelist + transform"]
    JG["JwtAuthGuard"]
    RG["RolesGuard<br/>@Roles('admin')"]
    CTRL["Controllers"]
    SVC["Services<br/>nghiệp vụ + transaction"]
    PRISMA["PrismaService"]
  end

  DB[("MySQL")]

  Client -->|"HTTP/JSON"| VP
  VP --> JG
  JG --> RG
  RG --> CTRL
  CTRL --> SVC
  SVC --> PRISMA
  PRISMA --> DB
  SVC -.->|"BigInt / Decimal → Number"| CTRL
  CTRL -.->|"ResponseInterceptor"| Client
```

```mermaid
flowchart TD
  A["Request /api/..."] --> B{"Route tồn tại?"}
  B -- không --> E404["404 Not Found"]
  B -- có --> C["ValidationPipe + DTO"]
  C -- sai --> E400["400 Bad Request"]
  C -- hợp lệ --> D{"Route có guard?"}
  D -- không --> H["Controller → Service"]
  D -- JwtAuthGuard --> F{"Access token hợp lệ?<br/>tài khoản active?"}
  F -- không --> E401["401 Unauthorized"]
  F -- có --> G{"RolesGuard cần admin?"}
  G -- không đủ quyền --> E403["403 Forbidden"]
  G -- hợp lệ --> H
  H --> I["Prisma → MySQL"]
  I --> J["Map snake_case → camelCase"]
  J --> K["ResponseInterceptor<br/>{ success, message, data }"]
  K --> L["Frontend"]
```

---

## 2. Sơ đồ use case

```mermaid
flowchart LR
  Guest(["👤 Khách"])
  Reader(["👤 Độc giả"])
  Admin(["🛠️ Admin"])

  subgraph AUTH["Xác thực"]
    U1([Đăng ký])
    U2([Đăng nhập / refresh])
    U3([Đăng xuất])
    U4([Xem / sửa hồ sơ])
    U5([Đổi mật khẩu])
    U25([Quên mật khẩu / đặt lại mật khẩu])
  end

  subgraph CONTENT["Nội dung"]
    U6([Xem thể loại])
    U7([Xem / lọc truyện])
    U8([Xem chi tiết truyện])
    U9([Đọc chương])
    U10([Bình luận / trả lời])
    U11([Đánh giá truyện])
    U12([Lưu truyện])
    U13([Lịch sử đọc])
  end

  subgraph NOTI["Thông báo"]
    U14([Xem thông báo trên panel chuông])
    U15([Xem trang thông báo])
    U16([Đánh dấu đã đọc])
  end

  subgraph REPORT["Báo cáo"]
    U17([Báo cáo chương])
    U18([Báo cáo bình luận])
  end

  subgraph ADMIN["Quản trị"]
    U19([Quản lý người dùng])
    U20([Quản lý truyện / chương])
    U21([Quản lý thể loại])
    U22([Kiểm duyệt bình luận])
    U23([Xử lý báo cáo])
    U24([Gửi thông báo hệ thống])
  end

  Guest --> U1
  Guest --> U25
  Guest --> U2
  Guest --> U6
  Guest --> U7
  Guest --> U8
  Guest --> U9
  Guest --> U11
  Guest --> U18

  Reader --> U3
  Reader --> U4
  Reader --> U5
  Reader --> U10
  Reader --> U12
  Reader --> U13
  Reader --> U14
  Reader --> U15
  Reader --> U16
  Reader --> U17
  Reader --> U18

  Admin --> U19
  Admin --> U20
  Admin --> U21
  Admin --> U22
  Admin --> U23
  Admin --> U24
```

Admin kế thừa quyền của Độc giả; Độc giả kế thừa quyền của Khách.

---

## 3. Bảng API & quyền truy cập

| Nhóm | Method & route | Quyền |
|---|---|---|
| App | `GET /api` | public |
| Auth | `POST /api/auth/register`, `/login`, `/refresh`, `/logout` | public |
| Auth | `POST /api/auth/forgot-password` | public |
| Auth | `POST /api/auth/reset-password` | public (cần token trong email) |
| Auth | `GET /api/auth/me` | đăng nhập |
| Users | `GET /api/users?page&limit`, `GET /api/users/:id` | admin |
| Users | `GET /api/users/roles`, `GET /api/users/statuses` | admin |
| Users | `POST /api/users`, `PATCH /api/users/:id`, `DELETE /api/users/:id` | admin |
| Users | `GET /api/users/me`, `PATCH /api/users/me` | đăng nhập |
| Users | `PATCH /api/users/me/password` | đăng nhập |
| Genres | `GET /api/genres?q`, `GET /api/genres/:id` | public |
| Genres | `POST /api/genres`, `PATCH /api/genres/:id`, `DELETE /api/genres/:id` | admin |
| Stories | `GET /api/stories`, `GET /api/stories/:slug` | public |
| Stories | `POST /api/stories/:slug/view` | public |
| Stories | `POST /api/stories`, `PATCH /api/stories/:id`, `DELETE /api/stories/:id` | admin |
| Chapters | `GET /api/stories/:storyId/chapters`, `GET /api/chapters/:id` | public |
| Chapters | `GET /api/chapters/recent?limit` | admin |
| Chapters | `POST /api/stories/:storyId/chapters`, `PATCH /api/chapters/:id`, `DELETE /api/chapters/:id` | admin |
| Comments | `GET /api/stories/:storyId/comments` | public |
| Comments | `GET /api/comments/me` | đăng nhập |
| Comments | `GET /api/comments?search&storyId&scope` | admin |
| Comments | `POST /api/stories/:storyId/comments`, `PATCH /api/comments/:id` | đăng nhập |
| Comments | `DELETE /api/comments/:id` | chủ sở hữu hoặc admin |
| Ratings | `GET /api/stories/:storyId/ratings` | public |
| Ratings | `GET /api/stories/:storyId/ratings/me` | đăng nhập |
| Ratings | `POST /api/stories/:storyId/ratings`, `DELETE /api/stories/:storyId/ratings` | đăng nhập |
| Bookmarks | `GET /api/bookmarks`, `GET /api/bookmarks/:storyId` | đăng nhập |
| Bookmarks | `POST /api/bookmarks`, `DELETE /api/bookmarks/:storyId` | đăng nhập |
| History | `GET /api/history`, `GET /api/history/:storyId` | đăng nhập |
| History | `POST /api/history` | đăng nhập |
| Notifications | `GET /api/notifications`, `GET /api/notifications/unread-count` | đăng nhập |
| Notifications | `PATCH /api/notifications/:id/read`, `PATCH /api/notifications/read-all` | đăng nhập |
| Notifications | `POST /api/notifications/broadcast` | admin |
| Reports | `POST /api/reports` | đăng nhập |
| Reports | `GET /api/reports?status&targetType&search` | admin |
| Reports | `PATCH /api/reports/:id` | admin |

Ghi chú:

- `:storyId` ở comments / ratings / bookmarks / history nhận **id hoặc slug** của truyện.
- `GET /api/chapters/:id` làm tăng `stories.total_views`.
- `POST /api/stories/:slug/view` cũng làm tăng lượt xem nhưng không cần nội dung chương.
- `PATCH /api/users/me` chỉ nhận `userName`, `email`, `avatar`; không cho đổi mật khẩu. Đổi mật khẩu phải dùng `PATCH /api/users/me/password` để xác thực mật khẩu hiện tại.
- Các route notifications luôn chỉ thao tác trên dữ liệu của chính user đang đăng nhập.

---

## 4. Sơ đồ thực thể (ERD)

```mermaid
erDiagram
  user_roles ||--o{ users : "phân quyền"
  user_status ||--o{ users : "trạng thái"
  users ||--o{ refresh_tokens : "phiên đăng nhập"
  users ||--o{ password_reset_tokens : "link đặt lại mật khẩu"
  users ||--o{ bookmarks : "lưu truyện"
  users ||--o{ ratings : "đánh giá"
  users ||--o{ history_reading : "lịch sử"
  users ||--o{ comments : "viết"
  users ||--o{ notifications : "nhận"
  users ||--o{ reports : "gửi báo cáo"
  users ||--o{ reports : "xử lý báo cáo"

  stories ||--o{ chapters : "có"
  stories ||--o{ story_genres : "gắn"
  genres ||--o{ story_genres : "thuộc"
  stories ||--o{ comments : "được bình luận"
  stories ||--o{ ratings : "được đánh giá"
  stories ||--o{ bookmarks : "được lưu"
  stories ||--o{ history_reading : "được đọc"
  stories ||--o{ notifications : "liên quan"

  chapters ||--o{ comments : "bình luận theo chương"
  chapters ||--o{ history_reading : "chương đang đọc"
  chapters ||--o{ notifications : "liên quan"
  comments ||--o{ comments : "parent - replies"
  comments ||--o{ notifications : "liên quan"

  users {
    int idUser PK
    string userName UK
    string email UK
    string password
    string role_id FK
    string status_id FK
  }
  stories {
    string id PK
    string slug UK
    string title UK
    string story_type
    string status
    decimal rating
    decimal rating_average
    bigint total_views
    int bookmark_count
    int total_chapters
    datetime last_updated
  }
  chapters {
    string id PK
    string story_id FK
    int number
    json pages
    longtext content
    datetime last_updated
  }
  comments {
    string id PK
    int user_id FK
    string story_id FK
    string chapter_id FK
    string parent_id FK
    text content
  }
  ratings {
    string id PK
    int user_id FK
    string story_id FK
    int score
  }
  bookmarks {
    string id PK
    int user_id FK
    string story_id FK
    datetime created_at
  }
  history_reading {
    string id PK
    int user_id FK
    string story_id FK
    string chapter_id FK
    datetime last_read_at
  }
  password_reset_tokens {
    string id PK
    string token_hash
    int user_id FK
    datetime expires_at
    datetime used_at
  }
  notifications {
    string id PK
    int user_id FK
    int source_user_id FK
    string type
    string title
    text message
    boolean is_read
    string story_id FK
    string chapter_id FK
    string comment_id FK
  }
  reports {
    string id PK
    int reporter_id FK
    string target_type
    string target_id
    string target_label
    string reason
    text details
    string status
    int reviewed_by_id FK
    datetime reviewed_at
  }
```

### Ràng buộc nghiệp vụ chính

| Bảng | Ràng buộc | Ý nghĩa |
|---|---|---|
| `stories` | `slug`, `title` UNIQUE | không trùng truyện |
| `chapters` | UNIQUE `story_id + number` | không trùng số chương trong một truyện |
| `story_genres` | UNIQUE `story_id + genre_id` | một thể loại chỉ gắn một lần |
| `ratings` | UNIQUE `user_id + story_id` | mỗi user một điểm / truyện |
| `bookmarks` | UNIQUE `user_id + story_id` | mỗi user lưu truyện một lần |
| `history_reading` | UNIQUE `user_id + story_id` | mỗi user một dòng lịch sử / truyện |
| `reports` | kiểm tra ở service theo `reporter + target + status=pending` | chặn gửi trùng báo cáo đang chờ xử lý |

---

## 5. Luồng xác thực

```mermaid
sequenceDiagram
  autonumber
  actor U as Người dùng
  participant AC as AuthController
  participant AS as AuthService
  participant DB as MySQL

  U->>AC: POST /api/auth/register
  AC->>AS: register(dto)
  AS->>DB: kiểm tra email / userName
  AS->>DB: tạo users + role user + status active
  AS-->>U: 201 thông tin tài khoản

  U->>AC: POST /api/auth/login
  AC->>AS: login(email, password)
  AS->>DB: lấy user + role + status
  AS->>AS: so khớp bcrypt
  AS->>DB: lưu refresh token đã hash
  AS-->>U: 200 accessToken + refreshToken

  U->>AC: GET /api/auth/me
  AC->>AC: JwtAuthGuard
  AC->>DB: JwtStrategy đọc user + role + status
  AC-->>U: 200 hồ sơ hiện tại
```

- `JwtStrategy.validate` kiểm tra user tồn tại và `status == active`; tài khoản bị khoá nhận `401`.
- Frontend lưu token trong `src/lib/session.ts`; axios tự gắn `Authorization: Bearer ...`.
- Khi gặp `401`, axios dùng refresh token một lần, lưu token mới rồi retry request. Refresh thất bại sẽ xoá phiên và phát sự kiện logout.

### 5.1 Luồng quên mật khẩu / đặt lại mật khẩu

Người dùng quên mật khẩu không cần đăng nhập: backend tạo token dùng một lần, gửi link qua email Resend, frontend mở trang `/reset-password?token=...` để đặt mật khẩu mới.

#### Bước 1 — Yêu cầu link đặt lại

```mermaid
sequenceDiagram
  autonumber
  actor U as Người dùng
  participant FP as Trang /forgot-password
  participant AC as AuthController
  participant AS as AuthService
  participant MS as MailService
  participant R as Resend API
  participant DB as MySQL

  U->>FP: nhập email
  FP->>AC: POST /api/auth/forgot-password { email }
  AC->>AC: ValidationPipe ForgotPasswordDto (IsEmail, MaxLength 45)
  AC->>AS: forgotPassword(dto)
  AS->>DB: tìm users theo email + statuses.name
  alt không có user hoặc status ≠ active
    AS-->>U: 200 "Nếu email tồn tại, link đã được gửi"
  else user hợp lệ và đang active
    AS->>AS: token = randomBytes(32).hex
    AS->>AS: token_hash = sha256(token)
    AS->>DB: BEGIN TRANSACTION
    AS->>DB: UPDATE password_reset_tokens SET used_at = now<br/>WHERE user_id = ? AND used_at IS NULL
    AS->>DB: INSERT password_reset_tokens<br/>(token_hash, expires_at = now + 30 phút)
    AS->>DB: COMMIT
    AS->>AS: resetLink = FRONTEND_URL + /reset-password?token=...
    AS->>MS: sendPasswordResetEmail(email, resetLink)
    MS->>R: POST https://api.resend.com/emails
    R-->>MS: 200 / lỗi
    opt Resend lỗi
      AS->>AS: ghi log lỗi, KHÔNG trả 500
    end
    AS-->>U: 200 cùng thông báo chung
  end
  FP-->>U: màn hình "Kiểm tra email của bạn"
```

Điểm quan trọng:

- **Chống dò email**: mọi trường hợp (email không tồn tại, tài khoản bị khoá, gửi mail lỗi) đều trả cùng một thông báo `200`. Lỗi gửi mail chỉ được ghi log.
- **Chỉ một link còn hiệu lực**: mỗi lần yêu cầu mới, toàn bộ token chưa dùng của user bị đánh dấu `used_at` trước khi tạo token mới.
- **Không lưu token thô**: DB chỉ giữ `sha256(token)`, link thật chỉ tồn tại trong email.
- **Hạn dùng 30 phút** (`PASSWORD_RESET_TTL_MS`); token hết hạn không gia hạn được.

#### Bước 2 — Đặt mật khẩu mới

```mermaid
sequenceDiagram
  autonumber
  actor U as Người dùng
  participant RP as Trang /reset-password
  participant AC as AuthController
  participant AS as AuthService
  participant DB as MySQL

  U->>RP: bấm link trong email
  RP->>RP: đọc ?token= từ searchParams
  alt thiếu token
    RP-->>U: "Link không hợp lệ" + yêu cầu link mới
  end
  U->>RP: nhập mật khẩu mới + xác nhận (≥ 8 ký tự)
  RP->>AC: POST /api/auth/reset-password { token, newPassword }
  AC->>AC: ValidationPipe ResetPasswordDto (token ≤ 128, password 8–72)
  AC->>AS: resetPassword(dto)
  AS->>DB: SELECT token theo token_hash<br/>used_at IS NULL AND expires_at > now
  alt không tìm thấy
    AS-->>U: 400 "Link không hợp lệ hoặc đã hết hạn"
  end
  AS->>DB: UPDATE used_at = now<br/>WHERE id = ? AND used_at IS NULL
  alt count ≠ 1 (request song song đã dùng token)
    AS-->>U: 400 "Link đã được sử dụng"
  end
  AS->>AS: bcrypt.hash(newPassword, 10)
  AS->>DB: UPDATE users SET password, last_update
  AS->>DB: UPDATE refresh_tokens SET revoked_at = now<br/>WHERE user_id = ? AND revoked_at IS NULL
  AS-->>U: 200 "Đặt lại mật khẩu thành công"
  RP-->>U: màn hình hoàn tất → link sang /login
```

Điểm quan trọng:

- Token bị **đánh dấu đã dùng trước khi đổi mật khẩu**, nên hai request đồng thời không thể dùng chung một link.
- Đổi mật khẩu xong **thu hồi toàn bộ refresh token** của user → mọi thiết bị phải đăng nhập lại.
- Access token cũ vẫn dùng được tối đa 15 phút (JWT không lưu trạng thái), sau đó phải refresh và sẽ thất bại vì refresh token đã bị thu hồi.
- `users.password` luôn lưu bcrypt hash; mật khẩu mới tuân cùng giới hạn với `POST /api/auth/register` (8–72 ký tự).

#### Cấu hình email (Resend)

| Biến môi trường | Bắt buộc | Ý nghĩa |
|---|---|---|
| `RESEND_API_KEY` | có (để gửi thật) | API key Resend; thiếu key thì link được in ra log backend thay vì gửi mail |
| `MAIL_FROM` | không | Địa chỉ gửi, dạng `Tên <email@domain>`; mặc định `StoryBubble <onboarding@resend.dev>` |
| `FRONTEND_URL` | nên có | Gốc URL để ghép link reset; mặc định `http://localhost:3000` |

Lưu ý khi triển khai:

- `onboarding@resend.dev` là địa chỉ **chỉ để test**: Resend chỉ cho gửi tới chính email đăng ký tài khoản Resend, gửi tới người khác trả `403`.
- Muốn gửi cho người dùng thật phải **verify domain** tại `resend.com/domains` rồi đặt `MAIL_FROM` bằng email thuộc domain đó.
- Thiếu `FRONTEND_URL` ở production sẽ tạo link trỏ về `localhost` → email không dùng được.
- Hiện chưa có rate limit cho `forgot-password`, nên cần chặn spam gửi mail ở tầng reverse proxy/WAF hoặc bổ sung throttler.

---

## 6. Luồng truyện (Stories)

### 6.1 Danh sách, lọc, phân trang

```mermaid
sequenceDiagram
  autonumber
  actor C as Client
  participant SC as StoriesController
  participant SS as StoriesService
  participant DB as MySQL

  C->>SC: GET /api/stories?page&limit&search&genre&type&status&sort
  SC->>SC: ValidationPipe QueryStoriesDto
  SC->>SS: findAll(query)
  SS->>DB: count + findMany theo where / orderBy
  DB-->>SS: danh sách truyện + _count.ratings
  SS->>SS: map camelCase + convert BigInt/Decimal
  SS-->>C: 200 { items, meta }
```

Bộ lọc:

- `search` / `q`: title, alternative_title, author, slug
- `genre`: id / slug / tên, hỗ trợ nhiều giá trị
- `type`: `Comic` | `Novel`
- `status`: `Ongoing` | `Completed` | `Hiatus`
- `sort`: `newest` | `updated` | `popular` | `rating` | `title` | `views` | `az`

### 6.2 Tạo truyện kèm thể loại

```mermaid
sequenceDiagram
  autonumber
  actor A as Admin
  participant G as JwtAuthGuard + RolesGuard
  participant SC as StoriesController
  participant SS as StoriesService
  participant DB as MySQL

  A->>G: POST /api/stories
  G->>G: kiểm tra token + role admin
  G->>SC: request hợp lệ
  SC->>SC: ValidationPipe CreateStoryDto
  SC->>SS: create(dto)
  SS->>SS: toSlug(title) + kiểm tra trùng
  SS->>DB: tạo stories + story_genres trong một lần ghi
  DB-->>SS: bản ghi mới
  SS-->>A: 201 story camelCase
```

Client gửi `genreIds`; service nhận id, slug hoặc tên thể loại, chuẩn hoá về id và loại trùng.

### 6.3 Chi tiết, cập nhật, xoá

```mermaid
flowchart TD
  A["GET /stories/:slug"] --> B["findUnique theo slug"]
  B -- không có --> C["404 Không tìm thấy truyện"]
  B -- có --> D["map story + genres + chapters"]

  E["PATCH /stories/:id (admin)"] --> F{"truyện tồn tại?"}
  F -- không --> C
  F -- có --> G["áp dụng field gửi lên"]
  G --> H{"có genreIds?"}
  H -- có --> I["transaction thay thế story_genres"]
  H -- không --> J["giữ nguyên thể loại"]
  I --> K["200 story sau cập nhật"]
  J --> K

  L["DELETE /stories/:id (admin)"] --> M["xoá truyện"]
  M --> N["cascade: chapters, comments, ratings,<br/>bookmarks, history, notifications"]
```

### 6.4 Tăng lượt xem

```mermaid
flowchart LR
  A["POST /stories/:slug/view<br/>hoặc GET /chapters/:id"] --> B{"truyện tồn tại?"}
  B -- không --> C["404"]
  B -- có --> D["total_views += 1"]
  D --> E{"total_views NULL?"}
  E -- có --> F["set = 1"]
  E -- không --> G["giữ kết quả increment"]
  F --> H["200 { id, slug, totalViews }"]
  G --> H
```

---

## 7. Luồng chương (Chapters)

### 7.1 Đăng chương mới + thông báo

Điểm quan trọng: **chương, thống kê truyện và thông báo được ghi trong cùng một transaction**. Nếu tạo thông báo lỗi thì chương cũng rollback, tránh trường hợp chương đã lưu nhưng client nhận lỗi.

```mermaid
sequenceDiagram
  autonumber
  actor A as Admin
  participant CC as ChaptersController
  participant CS as ChaptersService
  participant NS as NotificationsService
  participant DB as MySQL

  A->>CC: POST /api/stories/:storyId/chapters
  CC->>CS: create(storyId, dto)
  CS->>DB: lấy truyện + story_type
  CS->>CS: validate Comic.pages / Novel.content
  CS->>DB: lấy number lớn nhất
  CS->>DB: kiểm tra trùng number
  CS->>DB: BEGIN TRANSACTION
  CS->>DB: INSERT chapter
  CS->>DB: UPDATE stories.total_chapters
  CS->>DB: UPDATE stories.last_updated = now
  CS->>DB: SELECT bookmarks của truyện
  CS->>NS: createForUsers(new_chapter, bookmark users, tx)
  NS->>DB: INSERT notifications
  CS->>DB: COMMIT
  CS-->>A: 201 chapter
```

Nội dung thông báo:

- `type = new_chapter`
- `title = "<Tên truyện> có chương mới"`
- `message = "Chương <số>: <tên chương> đã được đăng"`
- liên kết `story_id`, `chapter_id`, `related_id`

Người nhận là toàn bộ user đã **bookmark truyện** tại thời điểm đăng chương. Người đăng chương cũng nhận thông báo nếu chính họ đã bookmark truyện.

### 7.2 Đọc chương → tăng lượt xem

```mermaid
sequenceDiagram
  autonumber
  actor R as Độc giả
  participant CC as ChaptersController
  participant CS as ChaptersService
  participant SS as StoriesService
  participant DB as MySQL

  R->>CC: GET /api/chapters/:id
  CC->>CS: findOne(id)
  CS->>DB: SELECT chapter + story
  CS->>SS: incrementViewsById(story.id)
  SS->>DB: UPDATE stories.total_views += 1
  DB-->>SS: total_views mới
  CS-->>R: 200 chapter + story.totalViews
```

`GET /api/stories/:storyId/chapters` chỉ trả danh sách chương, **không** tăng lượt xem.

### 7.3 Cập nhật / xoá chương

```mermaid
flowchart TD
  A["PATCH /chapters/:id (admin)"] --> B{"chương tồn tại?"}
  B -- không --> C["404 Không tìm thấy chương"]
  B -- có --> D{"đổi number?"}
  D -- có --> E{"trùng number trong truyện?"}
  E -- có --> F["409 Số chương đã tồn tại"]
  E -- không --> G["cập nhật chapter.last_updated"]
  D -- không --> G
  G --> H{"Novel nhận content rỗng?<br/>hoặc Comic nhận pages rỗng?"}
  H -- có --> I["400 Nội dung không hợp lệ"]
  H -- không --> J["200 chapter sau cập nhật"]

  K["DELETE /chapters/:id (admin)"] --> L["BEGIN TRANSACTION"]
  L --> M["DELETE chapter"]
  M --> N["cascade: comments, history, notifications"]
  N --> O["đếm lại chapters và cập nhật total_chapters"]
  O --> P["KHÔNG đổi stories.last_updated"]
  P --> Q["COMMIT → 200 chapter đã xoá"]
```

### 7.4 Quy tắc “Mới cập nhật”

```mermaid
flowchart LR
  A["Đăng chương mới"] --> B["stories.total_chapters = count(chapters)"]
  A --> C["stories.last_updated = now"]
  D["Sửa chương"] --> E["chỉ chapter.last_updated = now"]
  F["Xoá chương"] --> G["stories.total_chapters = count(chapters)"]
  F --> H["giữ nguyên stories.last_updated"]
```

Vì vậy xoá chương không đẩy truyện lên đầu danh sách “Mới cập nhật”; chỉ đăng chương mới mới cập nhật mốc này.

---

## 8. Luồng bình luận (Comments)

### 8.1 Xem bình luận

```mermaid
flowchart TD
  A["GET /stories/:storyId/comments"] --> B{"truyện tồn tại?"}
  B -- không --> C["404 Không tìm thấy truyện"]
  B -- có --> D{"có ?chapterId?"}
  D -- có --> E["kiểm tra chương thuộc truyện"]
  E -- sai --> F["404 / 400"]
  E -- đúng --> G["where chapter_id = chương"]
  D -- không --> H["where chapter_id IS NULL<br/>bình luận chung của truyện"]
  G --> I["lấy bình luận gốc, mới nhất trước"]
  H --> I
  I --> J["kèm replies + replyCount"]
  J --> K["200 { items, meta }"]
```

### 8.2 Đăng bình luận / trả lời

```mermaid
sequenceDiagram
  autonumber
  actor R as Độc giả
  participant CC as CommentsController
  participant CS as CommentsService
  participant NS as NotificationsService
  participant DB as MySQL

  R->>CC: POST /api/stories/:storyId/comments
  CC->>CS: create(user, storyId, dto)
  CS->>DB: tìm truyện theo id/slug
  CS->>CS: trim content, kiểm tra rỗng
  alt có chapterId
    CS->>DB: kiểm tra chương thuộc truyện
  end
  alt có parentId
    CS->>DB: lấy bình luận gốc
    CS->>CS: kiểm tra cùng truyện / cùng chương / parent là gốc
  end
  CS->>DB: INSERT comment
  opt là trả lời và người nhận khác người gửi
    CS->>NS: createForUsers(comment_reply)
    NS->>DB: INSERT notification
  end
  CS-->>R: 201 bình luận + user rút gọn
```

### 8.3 Sửa / xoá bình luận

```mermaid
flowchart TD
  A["PATCH /comments/:id"] --> B{"tồn tại?"}
  B -- không --> C["404"]
  B -- có --> D{"user_id = người gọi?"}
  D -- không --> E["403 Chỉ sửa bình luận của mình"]
  D -- có --> F["trim nội dung + cập nhật"]
  F --> G["200 bình luận sau sửa"]

  H["DELETE /comments/:id"] --> I{"tồn tại?"}
  I -- không --> C
  I -- có --> J{"chủ sở hữu hoặc admin?"}
  J -- không --> K["403 Không có quyền xoá"]
  J -- có --> L["xoá comment + cascade replies"]
  L --> M["200 { deleted, deletedReplies }"]
```

### 8.4 API kiểm duyệt

- `GET /api/comments/me`: bình luận của chính mình, dùng ở trang profile.
- `GET /api/comments`: admin xem tất cả; hỗ trợ `search`, `storyId`, `scope=all|story|chapter|reply`.

---

## 9. Luồng đánh giá (Ratings)

```mermaid
sequenceDiagram
  autonumber
  actor R as Độc giả
  participant RC as RatingsController
  participant RS as RatingsService
  participant DB as MySQL

  R->>RC: POST /api/stories/:storyId/ratings { score: 1..5 }
  RC->>RS: rate(userId, storyIdOrSlug, score)
  RS->>DB: tìm truyện
  RS->>DB: upsert ratings theo unique(user, story)
  RS->>DB: aggregate avg(score) + count
  RS->>DB: UPDATE stories.rating_average + rating
  RS-->>R: 200 { created, score, ratingAverage, ratingCount }
```

```mermaid
flowchart LR
  A["GET /stories/:storyId/ratings"] --> B["public, phân trang, kèm user"]
  C["GET /stories/:storyId/ratings/me"] --> D["cần đăng nhập<br/>chưa chấm → score: null"]
  E["POST /stories/:storyId/ratings"] --> F["upsert + tính lại trung bình"]
  G["DELETE /stories/:storyId/ratings"] --> H["xoá nếu có, idempotent"]
  H --> F
```

Điểm trung bình làm tròn 2 chữ số. Xoá hết đánh giá → `rating = ratingAverage = 0`, `ratingCount = 0`.

---

## 10. Luồng lưu truyện (Bookmarks)

Bookmark là nguồn xác định **người theo dõi truyện** để gửi thông báo chương mới.

```mermaid
flowchart TD
  A["POST /api/bookmarks { storyId }"] --> B{"truyện tồn tại?"}
  B -- không --> C["404 Không tìm thấy truyện"]
  B -- có --> D{"đã lưu?"}
  D -- chưa --> E["INSERT bookmarks<br/>bookmark_count = count"]
  D -- rồi --> F["không tạo trùng"]
  E --> G["200 { bookmarked: true, created: true }"]
  F --> H["200 { bookmarked: true, created: false }"]

  I["DELETE /api/bookmarks/:storyId"] --> J{"đã lưu?"}
  J -- chưa --> K["200 { bookmarked: false, deleted: false }"]
  J -- rồi --> L["DELETE + bookmark_count = count"]
  L --> M["200 { bookmarked: false, deleted: true }"]
```

`GET /api/bookmarks` trả danh sách truyện đã lưu; `GET /api/bookmarks/:storyId` trả `{ bookmarked }`.

---

## 11. Luồng lịch sử đọc (History)

```mermaid
sequenceDiagram
  autonumber
  actor R as Độc giả
  participant HC as HistoryController
  participant HS as HistoryService
  participant DB as MySQL

  R->>HC: POST /api/history { storyId, chapterId }
  HC->>HS: save(userId, dto)
  HS->>DB: tìm truyện theo id/slug
  HS->>DB: tìm chương + kiểm tra thuộc truyện
  HS->>DB: upsert history_reading theo unique(user, story)
  HS-->>R: 200 { lastReadAt, story, chapter }
```

```mermaid
flowchart LR
  A["GET /api/history"] --> B["truyện đã đọc, last_read_at giảm dần"]
  C["GET /api/history/:storyId"] --> D{"có lịch sử?"}
  D -- không --> E["200 { chapter: null, story }"]
  D -- có --> F["200 chương đang đọc dở"]
```

Mỗi user chỉ có một dòng lịch sử cho mỗi truyện; đọc chương khác sẽ cập nhật dòng cũ.

---

## 12. Luồng thông báo (Notifications)

### 12.1 Tạo thông báo chương mới

```mermaid
flowchart TD
  A["Admin đăng chương mới"] --> B["INSERT chapter + cập nhật story<br/>trong transaction"]
  B --> C["Lấy bookmarks của truyện"]
  C --> D{"có người lưu?"}
  D -- không --> E["Không tạo thông báo"]
  D -- có --> F["createMany notifications<br/>cùng transaction"]
  F --> G["COMMIT chapter + notifications"]
```

### 12.2 Đọc và đánh dấu thông báo

```mermaid
sequenceDiagram
  autonumber
  actor R as Độc giả
  participant NC as NotificationsController
  participant NS as NotificationsService
  participant DB as MySQL

  R->>NC: GET /api/notifications?isRead&type&page&limit
  NC->>NS: findAll(userId, query)
  NS->>DB: count + findMany theo user_id
  NS->>DB: count chưa đọc
  NS-->>R: 200 { items, meta.unreadCount }

  R->>NC: PATCH /api/notifications/:id/read
  NC->>NS: markAsRead(userId, id)
  NS->>DB: tìm thông báo thuộc user
  alt không thấy
    NS-->>R: 404
  else đã đọc
    NS-->>R: 200 { updated: false }
  else chưa đọc
    NS->>DB: UPDATE is_read = true
    NS-->>R: 200 { updated: true }
  end

  R->>NC: PATCH /api/notifications/read-all
  NC->>NS: markAllAsRead(userId)
  NS->>DB: updateMany is_read = true
  NS-->>R: 200 { updated, unreadCount: 0 }
```

### 12.3 Panel nổi dưới nút chuông

```mermaid
sequenceDiagram
  autonumber
  actor U as Người dùng
  participant Bell as NotificationBell
  participant Q as React Query
  participant API as Notifications API

  U->>Bell: bấm nút chuông
  Bell->>Q: mở panel, query notifications-preview
  Q->>API: GET /notifications?limit=8
  API-->>Bell: 8 thông báo mới nhất
  Bell-->>U: panel nổi dưới nút
  Bell->>Q: query unread-count định kỳ 60 giây
  Bell->>Q: panel đang mở → refetch 30 giây

  U->>Bell: bấm một thông báo
  Bell->>API: PATCH /notifications/:id/read (nếu chưa đọc)
  Bell->>U: đóng panel + điều hướng chương / truyện
  Bell->>Q: invalidate preview + unread-count

  U->>Bell: bấm “Đọc tất cả”
  Bell->>API: PATCH /notifications/read-all
  Bell->>Q: invalidate preview + unread-count
  Bell-->>U: cập nhật badge và danh sách

  U->>Bell: click ra ngoài / Escape
  Bell->>U: đóng panel
```

Hành vi giao diện:

- Nút chuông hiển thị ở mọi kích thước màn hình khi đã đăng nhập.
- Panel dùng `fixed` dưới header trên mobile, `absolute` neo vào nút chuông từ breakpoint `sm`.
- Hiển thị 8 thông báo mới nhất, icon theo loại, thời gian tương đối, trạng thái chưa đọc.
- Bấm item: đánh dấu đã đọc rồi mở chương/truyện. Nếu đánh dấu lỗi, hiển thị toast vì panel có thể đã đóng.
- “Đọc tất cả” cập nhật toàn bộ thông báo chưa đọc.
- Link “Xem tất cả thông báo” dẫn tới `/notifications`.
- Trang `/notifications` vẫn là danh sách đầy đủ, có lọc tất cả / chưa đọc và xử lý lỗi tải dữ liệu.

### 12.4 Loại thông báo

| Type | Nguồn | Liên kết |
|---|---|---|
| `new_chapter` | Có chương mới cho truyện đã lưu | `chapter_id`, `story_id` |
| `comment_reply` | Có người trả lời bình luận | `comment_id`, `chapter_id`, `story_id` |
| `system` | Admin broadcast | không bắt buộc |

Admin có thể gửi thông báo hệ thống tới toàn bộ tài khoản đang hoạt động qua `POST /api/notifications/broadcast`.

---

## 13. Luồng báo cáo (Reports)

### 13.1 Người dùng gửi báo cáo

```mermaid
sequenceDiagram
  autonumber
  actor R as Độc giả
  participant RC as ReportsController
  participant RS as ReportsService
  participant DB as MySQL

  R->>RC: POST /api/reports
  Note right of R: targetType: chapter | comment<br/>targetId, reason, details?
  RC->>RC: JwtAuthGuard + ValidationPipe
  RC->>RS: create(user, dto)
  RS->>DB: kiểm tra target tồn tại
  alt target không tồn tại
    RS-->>R: 404
  end
  RS->>DB: tìm báo cáo pending trùng
  alt đã có báo cáo pending
    RS-->>R: 409 Bạn đã báo cáo nội dung này
  end
  RS->>DB: INSERT reports<br/>kèm targetLabel + targetHref
  RS-->>R: 201 báo cáo
```

### 13.2 Admin xử lý báo cáo

```mermaid
flowchart TD
  A["GET /api/reports?status&targetType&search"] --> B["admin, phân trang"]
  B --> C["items + meta + summary<br/>pending / resolved / dismissed"]

  D["PATCH /api/reports/:id"] --> E{"báo cáo tồn tại?"}
  E -- không --> F["404 Không tìm thấy báo cáo"]
  E -- có --> G{"status hợp lệ?"}
  G -- không --> H["400"]
  G -- resolved / dismissed --> I["cập nhật status, reviewer,<br/>reviewed_at, resolution_note"]
  I --> J["200 báo cáo sau xử lý"]
```

- `targetType = chapter`: label gồm số chương, tên chương và tên truyện; link tới `/chapter/:id`.
- `targetType = comment`: label gồm người bình luận và đoạn trích; link tới chương hoặc truyện.
- Một người không thể gửi trùng báo cáo `pending` cho cùng `target`.

---

## 14. Luồng thể loại (Genres)

```mermaid
flowchart TD
  A["GET /api/genres?q="] --> B["public, lọc theo tên/slug"]
  C["POST /api/genres (admin)"] --> D["tự sinh slug từ tên"]
  D --> E{"trùng tên hoặc slug?"}
  E -- có --> F["409 hoặc thêm hậu tố -2, -3"]
  E -- không --> G["201 thể loại mới"]
  H["PATCH /api/genres/:id (admin)"] --> I["cập nhật + sinh lại slug nếu đổi tên"]
  I --> J["409 nếu trùng, 404 nếu không có"]
  K["DELETE /api/genres/:id (admin)"] --> L["xoá thể loại + cascade story_genres"]
```

---

## 15. Quy ước response & lỗi

### 15.1 Response thành công

```json
{
  "success": true,
  "message": "Success",
  "data": {}
}
```

Danh sách phân trang:

```json
{
  "data": {
    "items": [],
    "meta": { "page": 1, "limit": 10, "total": 0, "totalPages": 0 }
  }
}
```

### 15.2 Mã lỗi

| Mã | Khi nào |
|---|---|
| 400 | DTO sai, chương không thuộc truyện, reply sai phạm vi, nội dung rỗng |
| 401 | Thiếu / hết hạn / sai token, tài khoản bị khoá |
| 403 | Không phải admin, sửa/xoá dữ liệu của người khác |
| 404 | Truyện / chương / bình luận / thông báo / báo cáo không tồn tại |
| 409 | Trùng title, slug, số chương, tên thể loại, báo cáo pending |
| 500 | Lỗi không map được ở service |

`PrismaExceptionFilter` map `P2002` → `409`. Các lỗi Prisma khác → `500`, mỗi request chỉ gửi đúng một response.

### 15.3 Kiểu dữ liệu

- DB dùng `snake_case`, API trả `camelCase`.
- `BigInt` (`total_views`) và `Decimal` (`rating`, `rating_average`) được convert sang `Number`.
- Object `user` rút gọn chỉ gồm `idUser`, `userName`, `avatar`; không trả password.

---

## 16. Đồng bộ dữ liệu dư thừa

```mermaid
flowchart LR
  A["Xem chương / gọi view"] --> B["stories.total_views"]
  C["Đăng chương mới"] --> D["stories.total_chapters"]
  C --> E["stories.last_updated"]
  F["Xoá chương"] --> D
  F -.->|"không đổi"| E
  G["Thêm / bỏ bookmark"] --> H["stories.bookmark_count"]
  I["Chấm / đổi / bỏ đánh giá"] --> J["stories.rating<br/>stories.rating_average"]
  K["GET story"] --> L["ratingCount = count(ratings)"]
```

| Hành động | Cột được cập nhật | Ghi chú |
|---|---|---|
| Đọc chương / tăng view | `total_views` | atomic increment |
| Đăng chương | `total_chapters`, `last_updated` | kèm tạo notifications trong cùng transaction |
| Sửa chương | `chapters.last_updated` | không đổi thời gian truyện |
| Xoá chương | `total_chapters` | **không** đổi `last_updated` |
| Bookmark | `bookmark_count` | đếm lại sau thêm/xoá |
| Rating | `rating`, `rating_average` | tính lại từ bảng ratings |

---

## 17. Luồng dữ liệu frontend

### 17.1 API client và React Query

```mermaid
flowchart TD
  A["Component / Page"] --> B["lib/api/index.ts<br/>domain API"]
  B --> C["apiRequest()"]
  C --> D["axios http"]
  D -->|"gắn Bearer token"| E["NestJS /api"]
  E --> F["ApiEnvelope { data }"]
  F --> C
  C --> B
  B --> G["React Query cache"]
  G --> A

  D --> H{"401?"}
  H -- có --> I["refreshAccessToken()"]
  I -- thành công --> J["retry request"]
  I -- thất bại --> K["clearSession + logout event"]
```

Các module API chính trong `src/lib/api/index.ts`:

| Module | Chức năng |
|---|---|
| `authApi` | đăng ký, đăng nhập, logout, me, quên / đặt lại mật khẩu |
| `storiesApi` | danh sách, chi tiết, tạo/sửa/xoá, tăng view |
| `chaptersApi` | danh sách, recent, chi tiết, tạo/sửa/xoá |
| `genresApi` | CRUD thể loại |
| `commentsApi` | xem, tạo, sửa, xoá, kiểm duyệt |
| `ratingsApi` | xem, chấm, bỏ đánh giá |
| `bookmarksApi` | danh sách, kiểm tra, thêm, bỏ |
| `historyApi` | danh sách, đọc tiếp, lưu |
| `notificationsApi` | danh sách, unread, mark read, read-all, broadcast |
| `reportsApi` | gửi, danh sách admin, xử lý |
| `usersApi` | hồ sơ, đổi mật khẩu, quản trị user |

### 17.2 Bản đồ route frontend

| Route | Chức năng |
|---|---|
| `/` | trang chủ |
| `/browse` | duyệt, tìm kiếm, lọc truyện |
| `/novels` | truyện chữ |
| `/story/[slug]` | chi tiết truyện, danh sách chương, lưu truyện, đánh giá |
| `/chapter/[id]` | đọc truyện tranh / chữ, bình luận, báo cáo |
| `/profile` | hồ sơ, tủ sách, lịch sử, bình luận của tôi |
| `/notifications` | danh sách thông báo đầy đủ |
| `/login`, `/register` | xác thực người dùng |
| `/forgot-password` | nhập email để nhận link đặt lại mật khẩu |
| `/reset-password?token=...` | đặt mật khẩu mới bằng token trong email |
| `/admin/login` | đăng nhập quản trị |
| `/admin/dashboard` | dashboard, users, thể loại, bình luận, thông báo, báo cáo |
| `/admin/stories` | danh sách truyện quản trị |
| `/admin/stories/create` | tạo truyện |
| `/admin/stories/[slug]` | sửa truyện và quản lý chương |
| `/about`, `/Translators` | trang thông tin |

`MainLayout` bỏ header/footer ở khu vực `/admin` và `/chapter` để trang đọc/quản trị có layout riêng.

### 17.3 Cấu trúc header và thông báo

```mermaid
flowchart TB
  ROOT["RootLayout"]
  PROVIDERS["ReduxProvider + ReactQueryProvider"]
  MAIN["MainLayout"]
  HEADER["HomeHeader"]
  BELL["NotificationBell"]
  PANEL["Popover 8 thông báo"]
  PAGE["/notifications<br/>danh sách đầy đủ"]
  FOOTER["Footer"]

  ROOT --> PROVIDERS
  PROVIDERS --> MAIN
  MAIN --> HEADER
  MAIN --> FOOTER
  HEADER -->|"user đã đăng nhập"| BELL
  BELL --> PANEL
  PANEL -->|"Xem tất cả"| PAGE
```

---

## 18. Bản đồ module backend

```mermaid
flowchart TB
  APP["AppModule"]

  APP --> PRISMA["PrismaModule"]
  APP --> USER["UserModule"]
  APP --> AUTH["AuthModule"]
  APP --> GEN["GenresModule"]
  APP --> STO["StoriesModule"]
  APP --> CHA["ChaptersModule"]
  APP --> BOOK["BookmarksModule"]
  APP --> RATE["RatingsModule"]
  APP --> HIST["HistoryModule"]
  APP --> NOTI["NotificationsModule"]
  APP --> CMT["CommentsModule"]
  APP --> REPORT["ReportsModule"]

  CHA -->|"import"| STO
  CHA -->|"import"| NOTI
  AUTH --> USER
  RATE --> PRISMA
  BOOK --> PRISMA
  HIST --> PRISMA
  NOTI --> PRISMA
  CMT --> PRISMA
  REPORT --> PRISMA
```

- `ChaptersModule` dùng `StoriesService` để tăng lượt xem và `NotificationsService` để tạo thông báo chương mới.
- `NotificationsService.createForUsers` nhận thêm `Prisma.TransactionClient` tùy chọn để có thể ghi thông báo trong transaction của module gọi.
- `NotificationsModule` export service để module khác dùng lại.

---

## 19. Checklist bất biến quan trọng

- [x] Xoá chương không đổi `stories.last_updated`.
- [x] Chỉ đăng chương mới mới cập nhật `stories.last_updated`.
- [x] `total_chapters` luôn được đếm lại sau khi thêm/xoá chương.
- [x] Thông báo chương mới được tạo cho user đã bookmark truyện.
- [x] Chương, thống kê truyện và thông báo chương mới nằm trong cùng transaction.
- [x] Mỗi thông báo chỉ được đọc/sửa bởi chính user sở hữu.
- [x] API admin được bảo vệ bằng `JwtAuthGuard + RolesGuard`.
- [x] Response thành công luôn có dạng `{ success, message, data }`.
- [x] Lỗi Prisma `P2002` trả `409`, không gửi trùng response.
- [x] Frontend không lồng `<Link>` trong `<button>`.
- [x] `forgot-password` luôn trả cùng một thông báo, không lộ email có tồn tại.
- [x] DB chỉ lưu `sha256(token)` của link đặt lại mật khẩu.
- [x] Mỗi user chỉ có một link đặt lại còn hiệu lực; link cũ bị thu hồi khi yêu cầu mới.
- [x] Token reset bị đánh dấu đã dùng trước khi ghi mật khẩu mới (chống dùng lại / chạy song song).
- [x] Đặt lại mật khẩu thu hồi toàn bộ refresh token của user.

---

## 20. Cổng mật khẩu `/gate`

Web đang ở chế độ nội bộ: muốn xem bất kỳ trang nào, người dùng phải mở cổng `/gate` và ném đúng 4 chữ số mật khẩu vào rổ. Mục này ghi lại **cách cổng chặn người lẻn vào**, tức là các lớp bảo vệ đang có trong code.

### 20.1 File liên quan

| File | Vai trò |
|---|---|
| `web-truyen/src/proxy.ts` | Middleware chạy trước **mọi** request; không có cookie hợp lệ thì đá về `/gate` |
| `web-truyen/src/lib/gate.ts` | Ký / kiểm cookie bằng HMAC-SHA256, tạo và kiểm mã thử thách, so mật khẩu |
| `web-truyen/src/app/api/gate/route.ts` | `GET` cấp mã thử thách, `POST` nhận mật khẩu + cấp cookie, đếm số lần sai |
| `web-truyen/src/app/gate/page.tsx` | Trang cổng; chỉ gửi **độ dài** mật khẩu xuống trình duyệt |
| `web-truyen/src/components/gate/BasketballGate.tsx` | Sân bóng, kéo thả ném số, nút xoá số, thông báo lỗi |

Biến môi trường bắt buộc: `GATE_PASSWORD` (mật khẩu 4 số) và `GATE_SECRET` (khoá ký cookie). Thiếu một trong hai thì `gateConfigured()` trả `false`, cổng tự mở và có cảnh báo trong log — cố ý chọn "mở" để không khoá chết site.

### 20.2 Luồng mở cổng

```mermaid
sequenceDiagram
  participant U as Người dùng
  participant P as proxy.ts
  participant G as Trang /gate
  participant A as API /api/gate

  U->>P: GET /story/abc
  P->>P: kiểm cookie gate_pass
  alt không có / sai chữ ký / hết hạn
    P-->>U: 307 → /gate?next=/story/abc
  else hợp lệ
    P-->>U: trả trang (kèm Cache-Control cho CDN)
  end

  U->>G: mở trang cổng
  G->>A: GET /api/gate
  A-->>G: challenge (ký HMAC, hạn 3 phút)
  U->>G: ném đủ 4 số vào rổ
  G->>A: POST /api/gate { password, challenge }
  A->>A: kiểm challenge → kiểm hạn mức → so mật khẩu
  alt đúng
    A-->>G: 200 + Set-Cookie gate_pass (httpOnly)
    G->>U: chuyển về ?next=
  else sai
    A-->>G: 401 { remaining }
    G->>G: báo "Sai mật khẩu. Còn N lần thử."
  end
```

### 20.3 Các lớp chống lẻn vào

**1. Chặn ở server, không phải ở trình duyệt.** `proxy.ts` chạy trước khi trang được dựng. Sửa JS, tắt JS hay mở DevTools đều không qua được, vì quyết định cho vào nằm ở server.

**2. Cookie có chữ ký, không thể tự tạo.** Cookie `gate_pass` có dạng `<exp>.<nonce>.<passwordTag>.<signature>`:

- `signature` = HMAC-SHA256 của phần đầu, tính bằng `GATE_SECRET` — không biết khoá thì không tạo được chữ ký đúng.
- `exp` là hạn dùng 30 ngày, quá hạn thì bị từ chối.
- `passwordTag` = 16 ký tự đầu của SHA-256 mật khẩu hiện tại → **đổi `GATE_PASSWORD` là mọi cookie cũ mất hiệu lực ngay**.
- Cookie đặt `httpOnly` (JS không đọc được), `sameSite=lax`, `secure` khi chạy production.

**3. Mật khẩu không bao giờ đi xuống trình duyệt.** Server chỉ gửi `length` = số ký tự. So sánh mật khẩu dùng vòng lặp thời gian hằng (`diff |= a[i] ^ b[i]`) để không lộ thông tin qua thời gian phản hồi. Chữ ký cũng so theo cách này.

**4. Mỗi lần thử phải kèm mã thử thách dùng một lần.** `GET /api/gate` cấp một mã ký HMAC gồm thời điểm cấp + nonce:

- Mã có hạn **3 phút**.
- Mã phải "già" ít nhất **1,5 giây** mới dùng được → gửi ngay lập tức bị trả `too_soon`, nên một script không thể bắn liên tiếp.
- Mỗi nonce chỉ dùng một lần, lần thứ hai trả `challenge_used`; danh sách nonce đã dùng tự dọn khi hết hạn.
- Không có mã, hoặc chữ ký sai: trả `challenge_invalid`.

Nhờ vậy, một request trơ (curl, Postman) **không đủ** để thử mật khẩu.

**5. Giới hạn số lần sai.** Trong `route.ts`:

- `MAX_ATTEMPTS = 8` lần sai / 10 phút cho một khoá.
- `GLOBAL_MAX_ATTEMPTS = 30` lần sai / 10 phút cho cả site (trần chung).
- Vượt hạn mức: trả `429` kèm header `retry-after` (số giây phải chờ).
- Mỗi lần sai trả thêm `remaining` để cổng báo còn bao nhiêu lượt.
- Đăng nhập đúng thì **xoá bộ đếm** của cả khoá riêng lẫn trần chung.

**6. Không tin `x-forwarded-for` theo mặc định.** Header này do người gửi tự đặt, tin nó là đổi IP giả để dò vô hạn. Vì vậy `clientKey()` chỉ đọc IP khi `TRUST_PROXY=1`; nếu không, mọi người dùng chung khoá `*` và bộ đếm chỉ cộng **một lần** cho mỗi lần sai (biến `shared`), tránh đếm đôi làm khoá sớm hơn dự kiến.

**7. Chống open-redirect ở `?next=`.** `safeTarget()` chỉ nhận đường dẫn nội bộ bắt đầu bằng `/` và không phải `//...`, không phải chính `/gate`. Nhờ vậy không thể lợi dụng cổng để đẩy người dùng sang site khác.

**8. Không lộ mật khẩu qua phản hồi.** Sai mật khẩu chỉ trả `wrong_password` + số lượt còn lại, không trả về ký tự đúng/sai từng vị trí, không trả mật khẩu hay `passwordTag`.

### 20.4 Bảng phản hồi của `/api/gate`

| Tình huống | Status | `error` |
|---|---|---|
| Cấp mã thử thách | 200 | — (`challenge`) |
| Thiếu `GATE_PASSWORD` / `GATE_SECRET` | 500 | `gate_not_configured` |
| Body không phải JSON | 400 | `invalid_body` |
| Không có mã / mã sai chữ ký / hết hạn | 400 | `challenge_invalid` |
| Gửi trước 1,5 giây | 400 | `too_soon` |
| Dùng lại mã | 400 | `challenge_used` |
| Sai mật khẩu | 401 | `wrong_password` (+ `remaining`) |
| Quá số lần sai | 429 | `too_many_attempts` (+ `retry-after`) |
| Đúng mật khẩu | 200 | — (kèm `Set-Cookie`) |

### 20.5 Điểm cần lưu ý

- Bộ đếm nằm trong RAM của module (`Map`). Khởi động lại server, hoặc chạy nhiều instance, thì bộ đếm về 0 — nên giới hạn này chỉ là lớp chặn tạm, không phải hàng rào tuyệt đối.
- Khi **chưa** đặt `TRUST_PROXY=1`, bộ đếm là toàn site: ai đó ném sai 8 lần sẽ khoá cổng 10 phút cho **mọi người**. Đặt `TRUST_PROXY=1` khi frontend thật sự chạy sau proxy tin cậy để tách theo IP.
- `matcher` trong `proxy.ts` bỏ qua mọi URL có dấu chấm (`.*\..*`) để không chặn file tĩnh. Đây là kẽ hở đã biết: đường dẫn chứa dấu chấm có thể không bị kiểm cổng. Nếu cần siết, đổi matcher sang danh sách đuôi file cụ thể (`.*\.(?:png|jpg|svg|ico|css|js|txt|xml)$`) và khai báo lại.
- Trang `/gate` và `/api/gate` không bị chặn (nếu chặn thì không ai mở được cổng), và `/gate` đặt `robots: noindex`.
