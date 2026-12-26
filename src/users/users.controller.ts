import { Controller, Get, Param, ParseBoolPipe, Query } from '@nestjs/common';
import { UsersService } from './users.service.js';

@Controller('users')
export class UsersController {
  constructor(private readonly userservice: UsersService) {}

  @Get(':name/order/:id')
  getUser(
    @Param('name') name: string,
    @Param('id') id: string,
    @Query('gst') gst: string,
  ) {
    const isGst = gst && gst === 'true' ? true : false;
    return this.userservice.getUser(name, id, isGst);
  }
}
