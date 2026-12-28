import { IsNotEmpty, IsString } from 'class-validator';
import { CreateUserDto } from './create.user.dto.js';

export class UpdateUserDto extends CreateUserDto {}

export class UpdateUserNameDto {
  @IsString()
  @IsNotEmpty()
  name: string;
}
