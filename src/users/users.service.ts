import { Injectable } from '@nestjs/common';

@Injectable()
export class UsersService {
  getUser(name: string, id: string, isGst: boolean): string {
    if (isGst)
      return `Welcome ${name},\n Please find your new order ID : ${id}, and your GST ammount is 1800 USD`;
    return `Welcome ${name},\n Please find your new order ID : ${id}`;
  }
}
