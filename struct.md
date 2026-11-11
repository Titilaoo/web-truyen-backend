# Cấu trúc & luồng hoạt động API — web-truyen-backend

Tài liệu mô tả hệ thống API hiện có (NestJS + Prisma + MySQL), kèm sơ đồ Mermaid cho từng nhóm chức năng.

- Global prefix: `/api`
- Port: `4000`
- Mọi response được bọc bởi `ResponseInterceptor`: `{ success, message, data }`
- Lỗi được chuẩn hoá bởi `PrismaExceptionFilter` + `HttpException` của Nest

---

## 1. Kiến trúc tổng thể

```mermaid
flowchart LR
  Client["Next.js frontend<br/>web-truyen"]

  subgraph Nest["NestJS server (port 4000, prefix /api)"]
    direction TB
    VP["ValidationPipe<br/>whitelist + transform"]
    subgraph Guards["Bảo vệ request"]
      JG["JwtAuthGuard<br/>kiểm tra Bearer token"]
      RG["RolesGuard<br/>@Roles admin"]
    end
    CTRL["Controllers"]
    SVC["Services<br/>nghiệp vụ + transaction"]
    PRISMA["PrismaService<br/>adapter mariadb"]
  end

  DB[("MySQL<br/>webcomic")]

  Client -->|"HTTP/JSON"| VP
  VP --> Guards
  JG --> RG
  RG --> CTRL
  CTRL --> SVC
  SVC --> PRISMA
  PRISMA --> DB
  SVC -.->|"BigInt/Decimal → Number"| CTRL
  CTRL -.->|"ResponseInterceptor"| Client
```

**Thứ tự xử lý một request**

```mermaid
flowchart TD
  A["Request /api/..."] --> B{"Route tồn tại?"}
  B -- không --> E404["404 Not Found"]
  B -- có --> C["ValidationPipe<br/>DTO + whitelist"]
  C -- sai dữ liệu --> E400["400 Bad Request"]
  C -- hợp lệ --> D{"Có gắn guard?"}
  D -- JwtAuthGuard --> F{"Token hợp lệ?"}
  F -- không --> E401["401 Unauthorized"]
  F -- có --> G{"RolesGuard cần role?"}
  D -- không --> H
  G -- sai role --> E403["403 Forbidden"]
  G -- đúng hoặc không yêu cầu --> H["Controller → Service"]
  H --> I["Prisma → MySQL"]
  I --> J["Map DB snake_case → camelCase<br/>BigInt/Decimal → Number"]
  J --> K["ResponseInterceptor<br/>200/201 { success, message, data }"]
```

---

## 2. Sơ đồ use case

```mermaid
flowchart LR
  Guest(["👤 Khách<br/>chưa đăng nhập"])
  Reader(["👤 Độc giả<br/>đã đăng nhập"])
  Admin(["🛠️ Admin"])

  subgraph AUTH["Xác thực"]
    U1([Đăng ký tài khoản])
    U2([Đăng nhập / làm mới token])
    U3([Đăng xuất])
    U4([Xem hồ sơ của tôi])
    U5([Cập nhật hồ sơ của tôi])
  end

  subgraph GEN["Thể loại"]
    U6([Xem danh sách thể loại])
    U7([Thêm - sửa - xoá thể loại])
  end

  subgraph STO["Truyện"]
    U8([Xem danh sách truyện<br/>lọc - tìm - sắp xếp])
    U9([Xem chi tiết truyện])
    U10([Tạo - sửa - xoá truyện])
    U11([Tăng lượt xem truyện])
  end

  subgraph CHA["Chương"]
    U12([Xem danh sách chương])
    U13([Đọc chương<br/>tự tăng lượt xem])
    U14([Thêm - sửa - xoá chương])
  end

  subgraph CMT["Bình luận"]
    U15([Xem bình luận theo truyện hoặc chương])
    U16([Đăng bình luận / trả lời])
    U17([Sửa bình luận của mình])
    U18([Xoá bình luận của mình])
    U19([Xoá bình luận vi phạm])
  end

  subgraph RATE["Đánh giá"]
    U20([Chấm điểm truyện 1-5])
    U21([Xem điểm trung bình và danh sách đánh giá])
    U22([Bỏ đánh giá của mình])
  end

  subgraph BOOK["Đánh dấu"]
    U23([Thêm / bỏ đánh dấu truyện])
    U24([Kiểm tra và xem danh sách đã đánh dấu])
  end

  subgraph HIST["Lịch sử đọc"]
    U25([Lưu chương đang đọc])
    U26([Xem danh sách truyện đã đọc])
    U27([Đọc tiếp chương đang dở])
  end

  subgraph NOTI["Thông báo"]
    U28([Xem thông báo và số chưa đọc])
    U29([Đánh dấu đã đọc])
  end

  Guest --> U1
  Guest --> U2
  Guest --> U6
  Guest --> U8
  Guest --> U9
  Guest --> U11
  Guest --> U12
  Guest --> U13
  Guest --> U15
  Guest --> U21

  Reader --> U3
  Reader --> U4
  Reader --> U5
  Reader --> U16
  Reader --> U17
  Reader --> U18
  Reader --> U20
  Reader --> U22
  Reader --> U23
  Reader --> U24
  Reader --> U25
  Reader --> U26
  Reader --> U27
  Reader --> U28
  Reader --> U29

  Admin --> U7
  Admin --> U10
  Admin --> U14
  Admin --> U19
```

Quan hệ phân cấp: **Admin** kế thừa toàn bộ quyền của **Độc giả**, **Độc giả** kế thừa toàn bộ quyền của **Khách**. Các use case ở trên chỉ vẽ quyền riêng của từng vai trò để sơ đồ gọn.

---

## 3. Bảng API & quyền truy cập

| Nhóm | Method & route | Quyền |
|---|---|---|
| Auth | `POST /api/auth/register` | public |
| Auth | `POST /api/auth/login`, `/refresh`, `/logout` | public |
| Auth | `GET /api/auth/me` | đăng nhập |
| Users | `GET /api/users?page&limit&search`, `GET /api/users/:id` | admin |
| Users | `POST /api/users`, `PATCH /api/users/:id`, `DELETE /api/users/:id` | admin |
| Users | `PATCH /api/users/me` | đăng nhập |
| Genres | `GET /api/genres`, `GET /api/genres/:id` | public |
| Genres | `POST/PATCH/DELETE /api/genres` | admin |
| Stories | `GET /api/stories`, `GET /api/stories/:slug` | public |
| Stories | `POST /api/stories/:slug/view` | public |
| Stories | `POST/PATCH/DELETE /api/stories` | admin |
| Chapters | `GET /api/stories/:storyId/chapters`, `GET /api/chapters/:id` | public |
| Chapters | `POST/PATCH/DELETE /api/chapters` | admin |
| Comments | `GET /api/stories/:storyId/comments` | public |
| Comments | `POST /api/stories/:storyId/comments`, `PATCH/DELETE /api/comments/:id` | đăng nhập |
| Ratings | `GET /api/stories/:storyId/ratings` | public |
| Ratings | `GET .../ratings/me`, `POST`, `DELETE` | đăng nhập |
| Bookmarks | `GET/POST /api/bookmarks`, `GET/DELETE /api/bookmarks/:storyId` | đăng nhập |
| History | `GET/POST /api/history`, `GET /api/history/:storyId` | đăng nhập |
| Notifications | `GET /api/notifications`, `GET /api/notifications/unread-count` | đăng nhập |
| Notifications | `PATCH /api/notifications/:id/read`, `PATCH /api/notifications/read-all` | đăng nhập |

> `:storyId` ở comments / ratings / bookmarks / history đều nhận **id hoặc slug** của truyện.

---

## 4. Sơ đồ thực thể (ERD)

```mermaid
erDiagram
  user_roles ||--o{ users : "phân quyền"
  users ||--o{ bookmarks : "đánh dấu"
  users ||--o{ ratings : "chấm điểm"
  users ||--o{ history_reading : "lịch sử"
  users ||--o{ comments : "viết"
  users ||--o{ notifications : "nhận"

  stories ||--o{ chapters : "có"
  stories ||--o{ story_genres : "gắn"
  genres ||--o{ story_genres : "thuộc"
  stories ||--o{ comments : "được bình luận"
  stories ||--o{ ratings : "được chấm"
  stories ||--o{ bookmarks : "được đánh dấu"
  stories ||--o{ history_reading : "được đọc"
  stories ||--o{ notifications : "liên quan"

  chapters ||--o{ comments : "bình luận theo chương"
  chapters ||--o{ history_reading : "chương đang đọc"
  chapters ||--o{ notifications : "liên quan"
  comments ||--o{ comments : "parent - replies"
  comments ||--o{ notifications : "liên quan"

  users {
    int idUser PK
    string userName
    string email
    int role_id FK
    int status_id FK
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
  }
  chapters {
    string id PK
    string story_id FK
    int number
    json pages
    longtext content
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
  }
  history_reading {
    string id PK
    int user_id FK
    string story_id FK
    string chapter_id FK
    datetime last_read_at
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
```

**Ghi chú ràng buộc nghiệp vụ**

| Bảng | Ràng buộc | Ý nghĩa |
|---|---|---|
| `stories` | `slug`, `title` UNIQUE | không trùng truyện |
| `chapters` | UNIQUE `story_id + number` | không trùng số chương trong một truyện |
| `story_genres` | UNIQUE `story_id + genre_id` | một thể loại chỉ gắn một lần |
| `ratings` | UNIQUE `user_id + story_id` | mỗi user một điểm / truyện |
| `bookmarks` | UNIQUE `user_id + story_id` | mỗi user đánh dấu một lần |
| `history_reading` | UNIQUE `user_id + story_id` | mỗi user một dòng lịch sử / truyện |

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
  AS->>DB: kiểm tra email / userName tồn tại
  AS->>DB: tạo users + user_roles user + user_status active
  AS-->>U: 201 thông tin tài khoản

  U->>AC: POST /api/auth/login
  AC->>AS: login(email, password)
  AS->>DB: lấy user + role + status
  AS->>AS: so khớp bcrypt
  AS->>DB: lưu refresh token
  AS-->>U: 200 accessToken + refreshToken

  U->>AC: GET /api/auth/me (Bearer accessToken)
  AC->>AS: lấy user từ token
  AS->>DB: SELECT user + roles + statuses
  AS-->>U: 200 hồ sơ hiện tại
```

`JwtStrategy.validate` trả `{ idUser, userName, email, role }`. Token của tài khoản bị khoá (`status != active`) bị từ chối `401`.

---

## 6. Luồng truyện (Stories)

### 6.1 Xem danh sách + lọc + phân trang

```mermaid
sequenceDiagram
  autonumber
  actor C as Client
  participant SC as StoriesController
  participant SS as StoriesService
  participant DB as MySQL

  C->>SC: GET /api/stories?page&limit&search&genre&type&status&sort
  SC->>SC: ValidationPipe kiểm tra QueryStoriesDto
  SC->>SS: findAll(query)
  SS->>DB: đếm tổng bản ghi theo where
  SS->>DB: findMany where + orderBy + skip/take<br/>kèm _count.ratings
  DB-->>SS: danh sách truyện
  SS->>SS: map snake_case → camelCase<br/>BigInt/Decimal → Number
  SS-->>SC: { items, meta: page, limit, total, totalPages }
  SC-->>C: 200 { success, message, data }
```

Bộ lọc: `search`/`q` (title, alternative_title, author, slug), `genre` (id/slug/tên, hỗ trợ nhiều giá trị), `type` (`Comic`/`Novel`), `status` (`Ongoing`/`Completed`/`Hiatus`), `sort` (`newest|updated|popular|rating|title|views|az`).

### 6.2 Tạo truyện kèm thể loại

```mermaid
sequenceDiagram
  autonumber
  actor A as Admin
  participant G as JwtAuthGuard + RolesGuard
  participant SC as StoriesController
  participant SS as StoriesService
  participant DB as MySQL

  A->>G: POST /api/stories + Bearer token
  G->>G: kiểm tra token và role admin
  G-->>A: 401/403 nếu không hợp lệ
  G->>SC: request
  SC->>SC: ValidationPipe CreateStoryDto<br/>title bắt buộc, type mặc định Comic
  SC->>SS: create(dto)
  SS->>SS: toSlug(title) + tránh trùng slug
  SS->>DB: kiểm tra trùng title / slug
  SS->>DB: $transaction<br/>1. tạo stories<br/>2. xoá + tạo lại story_genres từ genreIds
  DB-->>SS: bản ghi mới
  SS-->>A: 201 story JSON camelCase
```

Quy ước: client gửi `genreIds` (không cần CRUD riêng cho `story_genres`), service nhận id **hoặc** slug **hoặc** tên thể loại, chuẩn hoá về id, khử trùng lặp.

### 6.3 Xem chi tiết, cập nhật, xoá

```mermaid
flowchart TD
  A["GET /stories/:slug"] --> B["findFirst theo slug"]
  B -- không có --> C["404 Không tìm thấy truyện"]
  B -- có --> D["map -> StoryResponse<br/>genres, rating, ratingAverage,<br/>ratingCount, totalViews, bookmarkCount"]

  E["PATCH /stories/:id (admin)"] --> F{"truyện tồn tại?"}
  F -- không --> C
  F -- có --> G["áp dụng field gửi lên"]
  G --> H{"có genreIds?"}
  H -- có --> I["transaction thay thế toàn bộ story_genres"]
  H -- không --> J["giữ nguyên thể loại"]
  I --> K["200 story sau cập nhật"]
  J --> K

  L["DELETE /stories/:id (admin)"] --> M["xoá truyện"]
  M --> N["cascade: chapters, comments, ratings,<br/>bookmarks, history_reading, notifications"]
```

### 6.4 Tăng lượt xem

```mermaid
flowchart LR
  A["POST /stories/:slug/view<br/>hoặc GET /chapters/:id"] --> B{"tìm truyện theo slug/id"}
  B -- không có --> C["404"]
  B -- có --> D["increment total_views + 1<br/>atomic ở DB"]
  D --> E{"total_views đang NULL?"}
  E -- có --> F["set = 1"]
  E -- không --> G["giữ kết quả increment"]
  F --> H["200 { id, slug, totalViews }"]
  G --> H
```

---

## 7. Luồng chương (Chapters)

### 7.1 Thêm chương

```mermaid
sequenceDiagram
  autonumber
  actor A as Admin
  participant CC as ChaptersController
  participant CS as ChaptersService
  participant DB as MySQL

  A->>CC: POST /api/stories/:storyId/chapters (admin)
  CC->>CS: create(storyId, dto)
  CS->>DB: lấy truyện -> story_type
  CS->>CS: validate nội dung theo loại<br/>Comic: pages[]<br/>Novel: content
  CS->>DB: lấy number lớn nhất
  CS->>DB: kiểm tra trùng number
  CS->>DB: $transaction<br/>1. tạo chapter number = max + 1<br/>2. cập nhật stories.total_chapters<br/>3. stories.last_updated = now
  CS-->>A: 201 chapter
```

### 7.2 Đọc chương → tự tăng lượt xem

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
  SS->>DB: UPDATE stories SET total_views = total_views + 1
  DB-->>SS: total_views mới
  CS-->>R: 200 chapter + story.totalViews
```

`GET /api/stories/:storyId/chapters` trả danh sách chương (phân trang, `order=asc|desc`) mà **không** tăng lượt xem.

### 7.3 Cập nhật / xoá chương

```mermaid
flowchart TD
  A["PATCH /chapters/:id (admin)"] --> B{"chương tồn tại?"}
  B -- không --> C["404 Không tìm thấy chương"]
  B -- có --> D{"đổi number?"}
  D -- có --> E{"trùng number trong truyện?"}
  E -- có --> F["409 Số chương đã tồn tại"]
  E -- không --> G["cập nhật chương<br/>last_updated = now"]
  D -- không --> G
  G --> I["200 chapter"]

  J["DELETE /chapters/:id (admin)"] --> K["xoá chương trong transaction"]
  K --> L["cascade: comments của chương,<br/>history_reading, notifications"]
  L --> M["đồng bộ total_chapters + last_updated của truyện"]
  M --> N["200 chapter đã xoá"]
```

---

## 8. Luồng bình luận (Comments)

### 8.1 Xem bình luận

```mermaid
flowchart TD
  A["GET /stories/:storyId/comments"] --> B{"truyện tồn tại?<br/>id hoặc slug"}
  B -- không --> C["404 Không tìm thấy truyện"]
  B -- có --> D{"có ?chapterId?"}
  D -- có --> E["kiểm tra chương tồn tại + thuộc truyện"]
  E -- sai --> F["404 Không tìm thấy chương<br/>hoặc 400 Chương không thuộc truyện này"]
  E -- đúng --> G["where chapter_id = chương"]
  D -- không --> H["where chapter_id IS NULL<br/>bình luận chung của truyện"]
  G --> I["lấy bình luận gốc parent_id NULL<br/>mới nhất trước, phân trang"]
  H --> I
  I --> J["mỗi bình luận kèm replies<br/>và replyCount"]
  J --> K["200 { items, meta }"]
```

### 8.2 Đăng bình luận / trả lời

```mermaid
sequenceDiagram
  autonumber
  actor R as Độc giả
  participant CC as CommentsController
  participant CS as CommentsService
  participant DB as MySQL

  R->>CC: POST /api/stories/:storyId/comments (Bearer)
  CC->>CS: create(user, storyId, dto)
  CS->>DB: tìm truyện theo id/slug
  CS->>CS: trim(content), kiểm tra rỗng
  alt có chapterId
    CS->>DB: kiểm tra chương thuộc truyện
  end
  alt có parentId
    CS->>DB: lấy bình luận gốc
    CS->>CS: kiểm tra cùng truyện,<br/>parent là bình luận gốc,<br/>cùng phạm vi chương
    CS->>CS: kế thừa chapter_id của bình luận gốc
  end
  CS->>DB: INSERT comments
  CS-->>R: 201 bình luận + user rút gọn
```

**Quy tắc kiểm tra khi trả lời**

```mermaid
flowchart TD
  A["Có parentId?"] --> B{"bình luận gốc tồn tại?"}
  B -- không --> C["404 Không tìm thấy bình luận gốc"]
  B -- có --> D{"cùng truyện?"}
  D -- không --> E["400 Bình luận không thuộc truyện này"]
  D -- có --> F{"parent là bình luận gốc?"}
  F -- không --> G["400 Chỉ trả lời được bình luận gốc"]
  F -- có --> H{"chapterId gửi lên<br/>khớp chương của parent?"}
  H -- không --> I["400 Câu trả lời phải cùng chương"]
  H -- có hoặc không gửi --> J["chapter_id = parent.chapter_id"]
```

### 8.3 Sửa / xoá bình luận

```mermaid
flowchart TD
  A["PATCH /comments/:id"] --> B{"tồn tại?"}
  B -- không --> C["404 Không tìm thấy bình luận"]
  B -- có --> D{"user_id = người gọi?"}
  D -- không --> E["403 Bạn chỉ sửa được bình luận của mình"]
  D -- có --> F["trim nội dung, cập nhật"]
  F --> G["200 bình luận sau sửa"]

  H["DELETE /comments/:id"] --> I{"tồn tại?"}
  I -- không --> C
  I -- có --> J{"chủ sở hữu<br/>hoặc role admin?"}
  J -- không --> K["403 Không có quyền xoá"]
  J -- có --> L["xoá bình luận<br/>cascade toàn bộ replies"]
  L --> M["200 { deleted: true, deletedReplies }"]
```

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
  RC->>RC: ValidationPipe kiểm tra score
  RC->>RS: rate(userId, storyIdOrSlug, score)
  RS->>DB: tìm truyện theo id/slug
  RS->>DB: upsert ratings theo unique(user_id, story_id)
  Note over RS,DB: lần đầu created = true<br/>các lần sau chỉ đổi score
  RS->>DB: aggregate avg(score) + count
  RS->>DB: cập nhật stories.rating_average và stories.rating
  RS-->>R: 200 { created, score, ratingAverage, ratingCount }
```

```mermaid
flowchart TD
  subgraph DOC["Đọc đánh giá"]
    A1["GET /stories/:storyId/ratings"] --> A2["public, phân trang<br/>kèm user rút gọn"]
    A3["GET /stories/:storyId/ratings/me"] --> A4["cần đăng nhập<br/>chưa chấm -> { score: null }"]
  end
  subgraph GHI["Ghi đánh giá"]
    B1["POST /ratings"] --> B2["upsert theo unique(user, story)"]
    B2 --> B3["tính lại trung bình + số lượt"]
    B3 --> B4["cập nhật stories.rating + rating_average"]
    C1["DELETE /ratings"] --> C2["xoá nếu có, idempotent"]
    C2 --> B3
  end
```

Điểm trung bình làm tròn 2 chữ số; xoá hết đánh giá → `rating = ratingAverage = 0`, `ratingCount = 0` (count tính realtime từ bảng `ratings`).

---

## 10. Luồng đánh dấu truyện (Bookmarks)

```mermaid
flowchart TD
  A["POST /api/bookmarks { storyId }"] --> B{"truyện tồn tại?"}
  B -- không --> C["404 Không tìm thấy truyện"]
  B -- có --> D{"đã đánh dấu?"}
  D -- chưa --> E["INSERT bookmarks<br/>bookmark_count + 1"]
  D -- rồi --> F["không tạo trùng"]
  E --> G["200 { bookmarked: true, created: true }"]
  F --> H["200 { bookmarked: true, created: false }"]

  I["DELETE /api/bookmarks/:storyId"] --> J{"đã đánh dấu?"}
  J -- chưa --> K["200 { bookmarked: false, deleted: false }"]
  J -- rồi --> L["DELETE + bookmark_count - 1"]
  L --> M["200 { bookmarked: false, deleted: true }"]

  N["GET /api/bookmarks"] --> O["danh sách truyện đã đánh dấu<br/>phân trang, mới nhất trước"]
  P["GET /api/bookmarks/:storyId"] --> Q["200 { bookmarked: boolean }"]
```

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
  HS->>DB: upsert history_reading theo unique(user_id, story_id)<br/>chapter_id + last_read_at = now
  HS-->>R: 200 { id, lastReadAt, story, chapter }
```

```mermaid
flowchart LR
  A["GET /api/history"] --> B["danh sách truyện đã đọc<br/>last_read_at giảm dần<br/>kèm story + chapter"]
  C["GET /api/history/:storyId"] --> D{"có lịch sử?"}
  D -- không --> E["200 { chapter: null, story }"]
  D -- có --> F["200 chương đang đọc dở"]
```

Mỗi user chỉ có **một dòng cho mỗi truyện**; đọc chương khác sẽ cập nhật dòng cũ (không sinh thêm).

---

## 12. Luồng thông báo (Notifications)

```mermaid
sequenceDiagram
  autonumber
  actor R as Độc giả
  participant NC as NotificationsController
  participant NS as NotificationsService
  participant DB as MySQL

  R->>NC: GET /api/notifications?isRead&type&page&limit
  NC->>NS: findAll(userId, query)
  NS->>DB: count + findMany theo user_id<br/>sắp created_at giảm dần
  NS->>DB: count chưa đọc
  NS-->>R: 200 { items, meta.unreadCount }

  R->>NC: PATCH /api/notifications/:id/read
  NC->>NS: markAsRead(userId, id)
  NS->>DB: tìm thông báo thuộc user
  alt không tìm thấy
    NS-->>R: 404 Không tìm thấy thông báo
  else đã đọc
    NS-->>R: 200 { updated: false }
  else chưa đọc
    NS->>DB: UPDATE is_read = true
    NS-->>R: 200 { updated: true }
  end

  R->>NC: PATCH /api/notifications/read-all
  NC->>NS: markAllAsRead(userId)
  NS->>DB: updateMany is_read = false -> true
  NS-->>R: 200 { updated: n, unreadCount: 0 }
```

Loại thông báo (`notifications_type`): `new_chapter`, `comment_reply`, `system`. Response kèm `sourceUser`, `story`, `chapter` rút gọn để UI hiển thị và điều hướng.

---

## 13. Luồng thể loại (Genres)

```mermaid
flowchart TD
  A["GET /api/genres?q="] --> B["public, lọc theo tên/slug"]
  C["POST /api/genres (admin)"] --> D["tự sinh slug từ tên"]
  D --> E{"trùng tên hoặc slug?"}
  E -- có --> F["409 Thể loại đã tồn tại<br/>hoặc thêm hậu tố -2, -3"]
  E -- không --> G["201 thể loại mới"]
  H["PATCH /api/genres/:id (admin)"] --> I["cập nhật + sinh lại slug nếu đổi tên"]
  I --> J["409 nếu trùng, 404 nếu không có"]
  K["DELETE /api/genres/:id (admin)"] --> L["xoá thể loại<br/>cascade story_genres"]
```

---

## 14. Quy ước chung

### 14.1 Response

```json
{
  "success": true,
  "message": "Thành công",
  "data": {}
}
```

Danh sách có phân trang:

```json
{
  "data": {
    "items": [],
    "meta": { "page": 1, "limit": 10, "total": 0, "totalPages": 0 }
  }
}
```

### 14.2 Mã lỗi thường gặp

| Mã | Khi nào |
|---|---|
| 400 | DTO sai, chương không thuộc truyện, reply sai phạm vi, nội dung rỗng |
| 401 | Thiếu / hết hạn / sai token, tài khoản bị khoá |
| 403 | Không phải admin, sửa/xoá bình luận của người khác |
| 404 | Truyện / chương / bình luận / thông báo không tồn tại |
| 409 | Trùng title, slug, số chương, tên thể loại |
| 500 | Lỗi không map được ở service |

### 14.3 Kiểu dữ liệu

- DB dùng `snake_case`, API trả `camelCase` (`total_chapters` → `totalChapters`, `last_updated` → `lastUpdated`).
- `BigInt` (`total_views`) và `Decimal` (`rating`, `rating_average`) được convert sang `Number` trước khi trả JSON.
- `Password`, `email` không bao giờ trả trong các object `user` rút gọn (chỉ `idUser`, `userName`, `avatar`).

### 14.4 Đồng bộ số liệu dư thừa

```mermaid
flowchart LR
  A["Xem chương / gọi view"] --> B["stories.total_views"]
  C["Thêm / xoá chương"] --> D["stories.total_chapters<br/>stories.last_updated"]
  E["Thêm / bỏ bookmark"] --> F["stories.bookmark_count"]
  G["Chấm / đổi / bỏ đánh giá"] --> H["stories.rating<br/>stories.rating_average"]
  I["GET story"] --> J["ratingCount = count(ratings)"]
```

---

## 15. Bản đồ module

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

  CHA -->|import| STO
  AUTH --> USER
  RATE --> PRISMA
  BOOK --> PRISMA
  HIST --> PRISMA
  NOTI --> PRISMA
  CMT --> PRISMA
```

`ChaptersModule` import `StoriesModule` để dùng `incrementViewsById` khi đọc chương.
