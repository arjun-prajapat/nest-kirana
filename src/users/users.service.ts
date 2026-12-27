import { Injectable } from '@nestjs/common';
import { findIndex } from 'rxjs';

@Injectable()
export class UsersService {
  private UserData: any[] = [
    {
      id: 1,
      name: 'Arjun',
      email: 'arjun@gmail.com',
    },
    {
      id: 2,
      name: 'Deepak',
      email: 'deepak@gmail.com',
    },
    {
      id: 3,
      name: 'Durgesh',
      email: 'durgesh@gmail.com',
    },
  ];

  //   getUser(name: string, id: string, isGst: boolean): string {
  //     if (isGst)
  //       return `Welcome ${name},\n Please find your new order ID : ${id}, and your GST ammount is 1800 USD`;
  //     return `Welcome ${name},\n Please find your new order ID : ${id}`;
  //   }

  getAllUser() {
    return {
      status: true,
      message: 'User list get successfully',
      data: this.UserData,
    };
  }

  getUserById(id: number) {
    const index = this.UserData.findIndex((user) => user.id === id);
    if (index === -1) {
      return {
        status: false,
        message: 'User not found!',
      };
    }
    return {
      status: true,
      message: 'User get successfully',
      data: this.UserData.find((user) => user.id === id),
    };
  }

  createUser(body: any): any {
    this.UserData.push(body);
    return {
      status: true,
      message: 'User created successfully',
      data: this.UserData,
    };
  }

  updateUser(id: number, body: any): any {
    const index = this.UserData.findIndex((user) => user.id === id);
    if (index === -1) {
      return {
        status: false,
        message: 'User not found!',
      };
    }
    this.UserData[index] = {
      id,
      ...body,
    };
    return {
      status: true,
      message: 'User Updated successfully',
      data: this.UserData,
    };
  }

  updateName(id: number, name: string): any {
    const user = this.UserData.find((user) => user.id === id);
    if (!user) {
      return {
        status: false,
        message: 'User not found!',
      };
    }
    user.name = name;
    const index = this.UserData.findIndex((user) => user.id === id);
    this.UserData[index] = user;
    return {
      status: true,
      message: 'User Name Updated successfully',
      data: this.UserData,
    };
  }

  deleteUser(id: number) {
    const index = this.UserData.findIndex((user) => user.id === id);
    if (index === -1) {
      return {
        status: false,
        message: 'User not found!',
      };
    }
    this.UserData.splice(index, 1);
    return {
      status: true,
      message: 'User Deleted succeessfully.',
    };
  }
}
