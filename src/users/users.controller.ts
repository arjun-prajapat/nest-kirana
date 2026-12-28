import {
  BadRequestException,
  Body,
  ConflictException,
  Controller,
  Delete,
  Get,
  NotFoundException,
  Param,
  ParseBoolPipe,
  Patch,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import { UsersService } from './users.service.js';
import { CreateUserDto } from './dto/create.user.dto.js';
import { UpdateUserDto, UpdateUserNameDto } from './dto/update.user.dto.js';
import { User } from './interface/user.interface.js';
import { ResponseDto } from './dto/response.dto.js';

@Controller('users')
export class UsersController {
  constructor(private readonly userservice: UsersService) {}

  @Get()
  getUser(): ResponseDto {
    const data: User[] = this.userservice.getAllUser();
    return {
      status: true,
      message: 'User list get successfully',
      data: data,
    };
  }

  @Get(':id')
  getUserById(@Param('id') id: string): ResponseDto {
    const user: User | Error | undefined = this.userservice.getUserById(
      Number(id),
    );
    return {
      status: true,
      message: 'User get successfully',
      data: user,
    };
  }

  @Post()
  createUser(@Body() createUserDto: CreateUserDto): ResponseDto {
    const createdUser: User | undefined | Error =
      this.userservice.createUser(createUserDto);

    return {
      status: true,
      message: 'User get successfully',
      data: createdUser,
    };
  }

  @Put(':id')
  updateUser(
    @Param('id') id: string,
    @Body() updateUserDto: UpdateUserDto,
  ): ResponseDto {
    const updatedUser = this.userservice.updateUser(Number(id), updateUserDto);
    return {
      status: true,
      message: 'User Updated successfully',
      data: updatedUser,
    };
  }

  @Patch(':id')
  updateUserName(
    @Param('id') id: string,
    @Body() updateUserNameDto: UpdateUserNameDto,
  ): ResponseDto {
    const updateUserName = this.userservice.updateName(
      Number(id),
      updateUserNameDto,
    );
    return {
      status: true,
      message: 'User Name Updated Successfully',
      data: updateUserName,
    };
  }

  @Delete(':id')
  DeleteUser(@Param('id') id: string): ResponseDto {
    const deleteUser = this.userservice.deleteUser(Number(id));
    if (deleteUser === true) {
      return {
        status: true,
        message: 'User Deleted Successfully',
      };
    } else {
      throw new BadRequestException();
    }
  }
}
