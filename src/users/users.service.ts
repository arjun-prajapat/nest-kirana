import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateUserDto } from './dto/create.user.dto.js';
import { UpdateUserDto, UpdateUserNameDto } from './dto/update.user.dto.js';
import { User } from './interface/user.interface.js';

@Injectable()
export class UsersService {
  private UserData: User[] = [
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

  getAllUser(): User[] {
    return this.UserData;
  }

  getUserById(id: number): User | undefined {
    const index = this.UserData.findIndex((user) => user.id === id);
    if (index === -1) {
      throw new NotFoundException('User not found!');
    }
    return this.UserData.find((user) => user.id === id);
  }

  createUser(createUserDto: CreateUserDto): User | undefined {
    // Check if email already exist
    const existing = this.UserData.find(
      (user) => user.email === createUserDto.email,
    );
    if (existing) {
      throw new ConflictException('User already exist!');
    }
    // Get Id
    const id = this.UserData.length + 1;
    this.UserData.push({ id, ...createUserDto });
    return { id, ...createUserDto };
  }

  updateUser(id: number, updateUserDto: UpdateUserDto): User | undefined {
    const index = this.UserData.findIndex((user) => user.id === id);
    if (index === -1) {
      throw new NotFoundException('User not found!');
    }
    this.UserData[index] = {
      id,
      ...updateUserDto,
    };
    return this.UserData[index];
  }

  updateName(
    id: number,
    updateUserNameDto: UpdateUserNameDto,
  ): User | undefined {
    const user = this.UserData.find((user) => user.id === id);
    if (!user) {
      throw new NotFoundException('User already exist!');
    }
    user.name = updateUserNameDto.name;
    const index = this.UserData.findIndex((user) => user.id === id);
    this.UserData[index] = user;
    return this.UserData[index];
  }

  deleteUser(id: number): boolean {
    const index = this.UserData.findIndex((user) => user.id === id);
    if (index === -1) {
      throw new NotFoundException('User not found!');
    }
    this.UserData.splice(index, 1);
    return true;
  }
}
