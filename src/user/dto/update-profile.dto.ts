import {
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

// Người dùng chỉ được tự cập nhật các trường hồ sơ cơ bản.
// Đổi mật khẩu phải dùng PATCH /users/me/password để xác thực mật khẩu hiện tại.
export class UpdateProfileDto {
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  @MaxLength(50)
  userName?: string;

  @IsOptional()
  @IsEmail()
  @MaxLength(255)
  email?: string;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  avatar?: string;
}
