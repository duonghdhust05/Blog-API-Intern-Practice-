# Tổng kết dự án Blog API - Tuần 7 & 8

Dưới đây là tổng kết chi tiết về quá trình xây dựng dự án và các kiến thức trọng tâm đã áp dụng trong tuần 7-8.

## 1. Chuẩn bị kiến thức

### 1.1. NodeJS & Express Cơ Bản
- **NodeJS**: Môi trường thực thi mã JavaScript phía server.
- **ExpressJS**: Đơn giản hóa quá trình tạo server, quản lý routing và xử lý các HTTP request/response.
- **Setup & Init Project**:
  - Khởi tạo dự án với `npm init -y`.
  - Cài đặt các dependencies cần thiết (express, dotenv, cors,...) và các dev-dependencies (typescript, ts-node-dev, eslint, prettier...).
  - Thiết lập cấu hình TypeScript (`tsconfig.json`) và các biến môi trường (`.env`).
  - Lệnh chạy dự án: Sử dụng lệnh `npm run dev` để chạy server trong dev mode.

### 1.2. Các Khái Niệm Cốt Lõi Trong Express
- **Routing (Điều hướng)**: Định tuyến các request từ client (GET, POST, PUT, DELETE) đến các controller tương ứng. Việc chia nhỏ route giúp source code dễ quản lý và mở rộng hơn.
- **Middleware**: Các hàm trung gian được thực thi trước khi request đến được controller cuối cùng. Middleware được dùng cho việc: kiểm tra xác thực (auth), log request, xử lý lỗi chung (error handling), hoặc phân tích body request (như `express.json()`).
- **Req & Res (Request & Response)**:
  - `req` (Request): Đối tượng chứa thông tin yêu cầu từ client (như `req.params`, `req.query`, `req.body`, `req.headers`).
  - `res` (Response): Đối tượng dùng để gửi phản hồi về cho client (status code, trả về dữ liệu định dạng JSON).

### 1.3. Cài Đặt & Thiết Lập CSDL MySQL
*(Note: Dự án Blog API hiện tại sử dụng PostgreSQL, nhưng quy trình setup MySQL chuẩn bị sẵn để có thể dễ dàng chuyển đổi cơ sở dữ liệu sau này nếu cần).*
- **Cài đặt**: Cài đặt MySQL Server và một công cụ quản lý GUI (như MySQL Workbench, DBeaver, hoặc DataGrip).
- **Tạo Database**: Khởi tạo database mới cho dự án bằng lệnh SQL `CREATE DATABASE blog_db;`.
- **Thiết lập URL kết nối**: Chuỗi kết nối của MySQL thường có định dạng: `mysql://USER:PASSWORD@HOST:PORT/DATABASE`. (Ví dụ: `mysql://root:password@localhost:3306/blog_db`).
- **Note**: Khi chuyển đổi từ PostgreSQL sang MySQL trong Prisma, chỉ cần đổi `provider = "postgresql"` thành `provider = "mysql"` trong file `schema.prisma` và thay đổi chuỗi kết nối (`DATABASE_URL`) trong file `.env`.

### 1.4. Thiết Lập Prisma & Các Method Tiêu Chuẩn
- **Thiết lập Prisma**:
  - Chạy lệnh `npx prisma init` để khởi tạo.
  - Định nghĩa cấu trúc các bảng (models: User, Post, Tag...) trong file `schema.prisma`.
  - Chạy `npx prisma migrate dev` để đồng bộ cấu trúc từ file schema xuống CSDL.
  - Chạy `npx prisma generate` để tạo ra Prisma Client để sử dụng trực tiếp trong mã nguồn.
- **Các phương thức Prisma cần thành thạo (để chuyển từ SQL sang Prisma)**:
  - `findMany()`: Lấy danh sách bản ghi (tương đương `SELECT *`). Thường kết hợp với `where` (điều kiện), `orderBy` (sắp xếp), `skip` & `take` (để phân trang).
  - `findUnique()` / `findFirst()`: Lấy một bản ghi duy nhất.
  - `create()`: Thêm mới dữ liệu (tương đương `INSERT INTO`).
  - `update()`: Cập nhật dữ liệu (tương đương `UPDATE`).
  - `delete()`: Xóa dữ liệu (tương đương `DELETE`).
  - **Relational queries**: Dễ dàng truy vấn các bảng có liên kết với nhau (ví dụ: lấy thông tin User kèm theo danh sách Post của họ thông qua thuộc tính `include`).

### 1.5. JWT & Luồng Xác Thực (Authentication Flow)
- **JWT (JSON Web Token)**: Là một chuỗi mã hóa gồm 3 phần (Header, Payload, Signature) dùng để xác thực và truyền tải thông tin an toàn giữa client và server. Sử dụng JWT là cơ chế không lưu trạng thái (Stateless), server không cần lưu session.
- **Luồng xác thực**:
  1. **Đăng ký (Register)**: Người dùng gửi thông tin (email, password). Server băm (hash) mật khẩu bằng `bcrypt` và lưu vào CSDL.
  2. **Đăng nhập (Login)**: Client gửi email/password. Server kiểm tra trong CSDL, nếu đúng sẽ tạo ra một chuỗi JWT (có chứa thông tin như `userId` ở phần payload) và trả token đó về cho client.
  3. **Gửi Request có bảo mật**: Client gửi kèm token này trong Header của request (định dạng `Authorization: Bearer <token>`) ở các thao tác cần quyền truy cập.
  4. **Middleware Xác thực (Auth Middleware)**: Server sử dụng một middleware chặn trước để giải mã và xác minh (verify) token này. Nếu hợp lệ, gắn `userId` vào `req` và cho phép đi tiếp vào controller. Nếu không, trả về lỗi 401 (Unauthorized).
- **Triển khai**: Sử dụng thư viện `jsonwebtoken` để `sign` và `verify` token. Phương pháp xác thực này là một tiêu chuẩn của ngành và sẽ được áp dụng trong hầu hết các dự án Back-end sau này.

---

## 2. Quá trình build dự án

### 2.1. Phân tích Đề tài & Yêu cầu (Requirements)

**Tóm tắt đề tài:**
- **Công nghệ nền tảng**: Node.js, Express, TypeScript.
- **Cơ sở dữ liệu**: Bắt đầu bằng truy vấn MySQL thô để hiểu cốt lõi SQL, sau đó chuyển đổi hoàn toàn sang Prisma ORM để tối ưu trải nghiệm phát triển (DX). Cấu hình kết nối với CSDL đám mây (PostgreSQL/MySQL).
- **Tính năng chính**:
  - Triển khai xác thực (Authentication) dựa trên JWT (Đăng ký/Đăng nhập).
  - Tạo các thao tác CRUD RESTful cho:
    - **Bài viết (Posts)**: Hỗ trợ phân trang, tìm kiếm, và lọc theo danh mục.
    - **Bình luận (Comments)**: Được lồng trong các bài viết.
    - **Danh mục (Categories) & Thẻ (Tags)**: Thể hiện mối quan hệ nhiều-nhiều.
    - **Hồ sơ người dùng (User Profiles)**.
  - Bảo vệ các endpoint bằng Middleware xác thực.
  - Triển khai xử lý lỗi tập trung và ghi nhật ký (logging).
- **Tài liệu API**: Tạo tài liệu chi tiết sử dụng Swagger và Bruno/Postman.
- **Triển khai (Deployment)**: Đưa dự án lên môi trường Production (như Render, Vercel, hoặc Railway).

### 2.2. Xác định Usecase & Workflow cơ bản

Ở giai đoạn xác định tài liệu đặc tả yêu cầu (SRS), hệ thống chia ra thành các nhóm chức năng chính. Hầu hết các thao tác thay đổi dữ liệu đều yêu cầu xác thực (Auth).

| Nhóm chức năng | Usecase | Yêu cầu Auth | Mô tả |
| --- | --- | --- | --- |
| **Auth** | Đăng ký, Đăng nhập | Không | Người dùng tạo tài khoản và nhận JWT token |
| | Refresh, Logout | Có | Cấp lại token mới hoặc hủy phiên đăng nhập |
| **Users** | Xem hồ sơ | Không/Có | Xem thông tin User. Nếu xem chi tiết bảo mật thì cần Auth |
| | Cập nhật, Xóa tài khoản | Có | Chỉ chủ sở hữu mới có quyền thực hiện |
| **Posts** | Xem danh sách & Chi tiết | Không | Mọi người đều có thể đọc bài viết, tìm kiếm và lọc |
| | Tạo, Sửa, Xóa bài viết | Có | Chỉ tác giả bài viết mới có quyền thao tác |
| **Comments**| Xem bình luận của bài viết | Không | Mọi người có thể đọc bình luận |
| | Viết, Sửa, Xóa bình luận | Có | Yêu cầu đăng nhập để tương tác |
| **Tags/Categories**| Xem danh sách | Không | Lọc bài viết theo danh mục/thẻ |
| | Thêm danh mục/thẻ mới | Có (Admin) | Chỉ quản trị hoặc người có quyền mới được thêm |

### 2.3. Kiến trúc dự án

Dự án áp dụng kiến trúc **Layered Architecture (Kiến trúc phân tầng)** kết hợp với mô hình **MVC (Model - View - Controller)** (loại bỏ View vì đây là API).
- **Lý do lựa chọn**: Phân tách rõ ràng trách nhiệm (Separation of Concerns). Controller chỉ lo việc nhận request/trả response, Service lo logic nghiệp vụ, Repository (Prisma) lo giao tiếp CSDL. Điều này giúp dễ dàng bảo trì, mở rộng và viết unit test sau này.

#### Cấu trúc thư mục (Folder Structure)

```text
src/
├── config/       # Cấu hình hệ thống (Database, Environment variables,...)
├── controllers/  # Tiếp nhận Request từ Route, gọi Service và trả về Response
├── docs/         # Chứa cấu hình tài liệu API (Swagger UI)
├── errors/       # Định nghĩa các lớp lỗi tùy chỉnh (Custom Error Classes)
├── interfaces/   # Chứa các TypeScript Interfaces (khai báo kiểu dữ liệu, OOP contracts)
├── middlewares/  # Các hàm trung gian (Auth, Error Handler, Validation)
├── routes/       # Định nghĩa các endpoint (URL) và trỏ tới Controller tương ứng
├── schemas/      # Zod schemas để validate dữ liệu đầu vào (Req Body, Params)
├── services/     # Chứa toàn bộ Logic nghiệp vụ cốt lõi
├── types/        # Các định nghĩa Typescript type dùng chung
├── utils/        # Các hàm tiện ích (Format, Pagination, Hash, JWT...)
└── index.ts      # Entry point, khởi tạo Express App và gắn các middlewares/routes
```

#### Sequence Diagram (Ví dụ CRUD cho Post)

```mermaid
sequenceDiagram
    participant C as Client
    participant R as Route (/api/posts)
    participant M as Auth Middleware
    participant Ctrl as PostController
    participant S as PostService
    participant DB as Prisma (Database)

    C->>R: POST /api/posts (kèm JWT)
    R->>M: Kiểm tra Token
    alt Token không hợp lệ
        M-->>C: 401 Unauthorized
    else Token hợp lệ
        M->>Ctrl: Gắn req.user, Next()
        Ctrl->>S: createPost(data, userId)
        S->>DB: prisma.post.create()
        DB-->>S: Post Entity mới
        S-->>Ctrl: Dữ liệu Post
        Ctrl-->>C: 201 Created (JSON)
    end
```

### 2.4. Thiết kế chi tiết & Áp dụng Design Patterns

Trong thư mục `src`, các thành phần được thiết kế để tuân thủ các nguyên tắc **SOLID**, đặc biệt là **Single Responsibility Principle (SRP)** và **Dependency Inversion Principle (DIP)** thông qua việc sử dụng Interfaces.

- **Interfaces (`src/interfaces`)**: Khai báo các hợp đồng (contracts) như `IPostService`, `IUserService`. Giúp định nghĩa rõ input/output của từng phương thức mà không phụ thuộc vào chi tiết triển khai thực tế.
- **Services (`src/services`)**: Triển khai các logic như băm mật khẩu, tạo token, kiểm tra quyền sở hữu bài viết. 
- **Controllers (`src/controllers`)**: Đọc dữ liệu từ `req` (body, params), bắt lỗi (try-catch) và chuyển lỗi xuống Error Middleware. Tránh việc nhồi nhét logic nghiệp vụ vào Controller.
- **Dependency Injection (DI)** (Mô hình hóa): Các Controller được tiêm (inject) các Service thông qua constructor hoặc biến (tùy chọn) để chia nhỏ logic và dễ mock dữ liệu khi test.

### 2.5. Tài liệu API (API Documentation)

Dự án chú trọng vào trải nghiệm cho các nhà phát triển Frontend thông qua tài liệu API hoàn chỉnh sử dụng **Swagger** và **Bruno** (công cụ thay thế Postman nhẹ hơn).

- **Swagger (`src/docs/swagger.ts`)**: Được tích hợp trực tiếp vào code bằng `swagger-ui-express` và `swagger-jsdoc`. Cung cấp giao diện trực quan tại endpoint `/api-docs` để xem chi tiết thông số request/response và test trực tiếp.
- **Bruno (`bruno/`)**: Chứa các file cấu hình call API dạng collection, hỗ trợ lưu biến môi trường (như Token) để test API cục bộ cực kỳ nhanh chóng.

Các tài liệu này được cấu trúc để cung cấp thông tin chi tiết cho các endpoint sau:

**Auth (Xác thực):**
- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/refresh`
- `POST /api/auth/logout`

**Users (Người dùng):**
- `GET /api/users/:id`
- `PUT /api/users/:id`
- `DELETE /api/users/:id`

**Posts (Bài viết):**
- `GET /api/posts` *(hỗ trợ query parameters cho pagination, search, filter)*
- `GET /api/posts/:id`
- `POST /api/posts`
- `PUT /api/posts/:id`
- `DELETE /api/posts/:id`

**Comments (Bình luận):**
- `GET /api/posts/:postId/comments`
- `POST /api/posts/:postId/comments`
- `PUT /api/comments/:id`
- `DELETE /api/comments/:id`

**Categories & Tags (Danh mục & Thẻ):**
- `GET /api/categories`
- `POST /api/categories`
- `GET /api/tags`
- `POST /api/tags`
