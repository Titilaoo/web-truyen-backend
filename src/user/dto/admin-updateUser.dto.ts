import { IsOptional, IsString } from 'class-validator';
import { UpdateUserDto } from './updateUser.dto';

export class AdminUpdateUserDto extends UpdateUserDto {
  @IsOptional()
  @IsString()
  roleId?: string;

  @IsOptional()
  @IsString()
  statusId?: string;
}
