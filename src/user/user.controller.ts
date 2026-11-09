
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
import { UpdateUserDto } from './dto/updateUser.dto';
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
    @Body() updateUserDto: UpdateUserDto,
  ) {
    return this.userService.update(user.idUser, updateUserDto);
  }

  // Admin cập nhật user theo ID
  @Patch(':id')
  @Roles('admin')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateUserDto: UpdateUserDto,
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
