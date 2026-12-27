import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseBoolPipe,
  Patch,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import { UsersService } from './users.service.js';

@Controller('users')
export class UsersController {
  constructor(private readonly userservice: UsersService) {}

  //   @Get(':name/order/:id')
  //   getUser(
  //     @Param('name') name: string,
  //     @Param('id') id: string,
  //     @Query('gst') gst: string,
  //   ) {
  //     const isGst = gst && gst === 'true' ? true : false;
  //     return this.userservice.getUser(name, id, isGst);
  //   }

  @Get()
  getUser() {
    return this.userservice.getAllUser();
  }

  @Get(':id')
  getUserById(@Param('id') id: string) {
    return this.userservice.getUserById(Number(id));
  }

  @Post()
  createUser(@Body() body: any) {
    return this.userservice.createUser(body);
  }

  @Put(':id')
  updateUser(@Param('id') id: string, @Body() body: any) {
    return this.userservice.updateUser(Number(id), body);
  }

  @Patch(':id')
  updateUserName(@Param('id') id: string, @Body('name') name: any) {
    return this.userservice.updateName(Number(id), name);
  }

  @Delete(':id')
  DeleteUser(@Param('id') id: string) {
    return this.userservice.deleteUser(Number(id));
  }
}
