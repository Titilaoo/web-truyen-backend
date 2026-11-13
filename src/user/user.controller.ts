
import {
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Body,
  Query,
  Patch,
  Delete,
  Inject,
  UseGuards,
} from '@nestjs/common';

import { UserService } from './user.service';
import { CreateUserDto } from './dto/createUser.dto';
import { AdminUpdateUserDto } from './dto/admin-updateUser.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { ChangePasswordDto } from './dto/change-password.dto';
import { PaginationDto } from '../common/types/pagination.dto';

import { Roles } from '../common/decorators/roles.decorator';
import { RolesGuard } from '../common/guards/roles.guard';
import { JwtAuthGuard } from '../auth/guards/jwt.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';

@Controller('users')
@UseGuards(JwtAuthGuard, RolesGuard)
export class UserController {
  constructor(
    @Inject('USER_SERVICE')
    private readonly userService: UserService,
  ) { }

  // Admin xem danh sách user
  @Get()
  @Roles('admin')
  getAllUser(@Query() paginationDto: PaginationDto) {
    return this.userService.findAll(paginationDto);
  }

  // Người dùng xem thông tin của chính mình
  @Get('me')
  getMyProfile(@CurrentUser() user: { idUser: number }) {
    return this.userService.FindOne(user.idUser);
  }

  // Admin lấy danh sách quyền và trạng thái
  @Get('roles')
  @Roles('admin')
  getRoles() {
    return this.userService.getRoles();
  }

  @Get('statuses')
  @Roles('admin')
  getStatuses() {
    return this.userService.getStatuses();
  }

  // Admin xem thông tin user theo ID
  @Get(':id')
  @Roles('admin')
  getOneUser(@Param('id', ParseIntPipe) id: number) {
    return this.userService.FindOne(id);
  }

  // Admin tạo user
  @Post()
  @Roles('admin')
  create(@Body() createUserDto: CreateUserDto) {
    return this.userService.create(createUserDto);
  }

  // User cập nhật hồ sơ của chính mình
  @Patch('me')
  updateMyProfile(
    @CurrentUser() user: { idUser: number },
    @Body() updateProfileDto: UpdateProfileDto,
  ) {
    return this.userService.update(user.idUser, updateProfileDto);
  }

  // Người dùng đổi mật khẩu (cần mật khẩu hiện tại)
  @Patch('me/password')
  changeMyPassword(
    @CurrentUser() user: { idUser: number },
    @Body() changePasswordDto: ChangePasswordDto,
  ) {
    return this.userService.changePassword(user.idUser, changePasswordDto);
  }

  // Admin cập nhật user theo ID
  @Patch(':id')
  @Roles('admin')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateUserDto: AdminUpdateUserDto,
  ) {
    return this.userService.update(id, updateUserDto);
  }

  // Admin xóa user
  @Delete(':id')
  @Roles('admin')
  delete(@Param('id', ParseIntPipe) id: number) {
    return this.userService.delete(id);
  }
}
