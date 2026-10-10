import { Controller, Get, Param, ParseIntPipe, Post, UsePipes, ValidationPipe, Body, Query, Patch, Delete, Inject } from "@nestjs/common";
import { UserService } from "./user.service";
import { CreateUserDto } from "./dto/createUser.dto";
import { userInfo } from "os";
import { PaginationDto } from "../common/types/pagination.dto";
import { UpdateUserDto } from "./dto/updateUser.dto";

@Controller('users')
export class UserController {
  constructor(@Inject('USER_SERVICE') private readonly UserService: UserService) { }// giúp cho ta dùng được hàm bên trong class khác.
  // @UsePipes(new ValidationPipe()) //turyền theo 1 method



  @Get()
  getAllUser(@Query() paginationDto: PaginationDto) {
    return this.UserService.findAll(paginationDto);
  };
  @Get(':id')
  getOneUser(@Param('id', ParseIntPipe) id: number) {
    return this.UserService.FindOne(id);
  }
  @Post()
  create(@Body() createUserDto: CreateUserDto) {
    return this.UserService.create(createUserDto);
  }
  @Patch(':id')

  update(
    @Param('id') id: string, 
    @Body() updateUserDto: UpdateUserDto){
    return this.UserService.update(Number(id),updateUserDto);
  }

  @Delete(':id')
  delete(
    @Param('id') id: string,
  ){
    return this.UserService.delete(Number(id))
  }

  




}