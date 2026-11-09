# Cấu trúc và kiến trúc dự án

Sơ đồ phản ánh các thư mục, tệp cấu hình và liên kết runtime có trong checkout hiện tại. Các thư mục sinh tự động được gom theo thư mục thay vì liệt kê từng tệp runtime.

## Bản đồ cấu trúc

```mermaid
flowchart TB
    root["web-truyen-backend/"]

    subgraph root_files["Tệp ở thư mục gốc"]
        package["package.json / package-lock.json"]
        readme["README.md"]
        env[".env"]
        http["example.http"]
        docs["struct.md / structure.drawio.svg"]
        configs["nest-cli.json / tsconfig.json / tsconfig.build.json"]
        tools[".gitignore / jest.config.ts<br/>.oxlintrc.json / .prettierrc / tsconfig.build.tsbuildinfo"]
        prisma_config["prisma.config.ts"]
    end

    subgraph app["src/ — mã nguồn ứng dụng"]
        bootstrap["main.ts"]
        app_files["app.module.ts / app.controller.ts / app.service.ts"]
        auth["auth/"]
        auth_files["auth.controller.ts / auth.service.ts / auth.module.ts"]
        auth_dtos["dto/: login / register / refresh / logout"]
        auth_security["guards/: jwt.guard.ts<br/>strategies/: jwt.strategy.ts"]
        user["user/"]
        user_files["user.controller.ts / user.service.ts / user.module.ts"]
        user_dtos["dto/: createUser.dto.ts / updateUser.dto.ts"]
        common["common/"]
        common_files["decorators / guards / filter / interceptors / types"]
        prisma_module["prisma/: prisma.module.ts / prisma.service.ts"]
        prisma_client["generated/prisma/: Prisma Client"]
    end

    subgraph prisma_assets["prisma/ — schema và dữ liệu"]
        schema["schema.prisma"]
        seed["seed.ts"]
        migrations["migrations/<br/>20260926141827_init<br/>20261004140029_update_password_length"]
    end

    subgraph tests["test/ và kiểm thử trong src/"]
        e2e["test/app.e2e-spec.ts"]
        e2e_config["test/jest-e2e.json"]
        unit["src/**/*.spec.ts"]
    end

    subgraph generated_and_build["Thư mục sinh / phụ trợ hiện có"]
        root_generated["generated/prisma/"]
        build["dist/"]
        package_deps["node_modules/"]
        skills[".agents/ .claude/ .cursor/ .devin/<br/>skills/"]
        dist_aux[".dist/"]
    end

    root --> root_files
    root --> app
    root --> prisma_assets
    root --> tests
    root --> generated_and_build
    app --> bootstrap
    app --> app_files
    app --> auth
    auth --> auth_files
    auth --> auth_dtos
    auth --> auth_security
    app --> user
    user --> user_files
    user --> user_dtos
    app --> common
    common --> common_files
    app --> prisma_module
    app --> prisma_client
    prisma_assets --> schema
    prisma_assets --> seed
    prisma_assets --> migrations
    tests --> e2e
    tests --> e2e_config
    tests --> unit
```

## Kiến trúc runtime

```mermaid
flowchart LR
    client["Client / HTTP"]
    bootstrap["main.ts<br/>NestFactory · port 4000<br/>prefix /api"]
    middleware["ValidationPipe<br/>PrismaExceptionFilter<br/>ResponseInterceptor"]
    app_module["AppModule"]

    client -->|"HTTP request"| bootstrap
    bootstrap --> middleware --> app_module

    subgraph modules["Các module được AppModule nạp"]
        app_controller["AppController<br/>AppService"]
        auth_controller["AuthController<br/>register · login · logout<br/>refresh · me"]
        auth_service["AuthService"]
        jwt_guard["JwtAuthGuard"]
        jwt_strategy["JWT strategy / Passport"]
        jwt_module["JwtModule"]
        user_controller["UserController<br/>CRUD người dùng"]
        user_service["UserService"]
        roles["Roles decorator<br/>RolesGuard"]
        prisma_module["PrismaModule"]
    end

    app_module --> app_controller
    app_module --> auth_controller
    app_module --> user_controller
    app_module --> prisma_module
    auth_controller --> auth_service
    auth_controller -->|"guard on /me"| jwt_guard
    jwt_guard --> jwt_strategy
    auth_service --> jwt_module
    user_controller --> roles
    user_controller --> user_service

    auth_service --> prisma_module
    user_service --> prisma_module
    prisma_module --> prisma_service["PrismaService"]
    prisma_service --> client_lib["Prisma Client<br/>src/generated/prisma"]
    client_lib --> adapter["@prisma/adapter-mariadb"]
    adapter --> database["MySQL<br/>stories · chapters · genres · story_genres<br/>users · user_roles · user_status · refresh_tokens<br/>bookmarks · ratings · comments<br/>history_reading · notifications"]
    schema["prisma/schema.prisma"] -. "generate client" .-> client_lib
    migrations["prisma/migrations/"] -. "migration definitions" .-> database
    seed["prisma/seed.ts"] -. "seed script" .-> database
```

## Ghi chú

- `src/generated/prisma/` là đường dẫn Prisma Client được khai báo trong `prisma/schema.prisma`; `generated/prisma/` cũng hiện diện ở thư mục gốc.
- `dist/` là đầu ra build, `node_modules/` là dependencies đã cài; nội dung hai thư mục này không được mở rộng trong sơ đồ.
- `.env` được liệt kê như tệp cấu hình, không hiển thị giá trị biến môi trường.