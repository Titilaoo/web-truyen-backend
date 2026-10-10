import { Module } from "@nestjs/common";
import { UserController } from "./user.controller";
import { UserService } from "./user.service";
import { PrismaModule } from "../prisma/prisma.module";

@Module({
  imports: [PrismaModule],
  controllers:[UserController],
  providers: [{
    provide: "USER_SERVICE",
    useClass: UserService
  }]
})
export class UserModule{}