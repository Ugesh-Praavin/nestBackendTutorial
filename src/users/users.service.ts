import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UsersService {
  private users = [
    {
      id: 1,
      name: 'John Carter',
      email: 'john.carter@example.com',
      role: 'CEO',
    },
    {
      id: 2,
      name: 'Emily Watson',
      email: 'emily.watson@example.com',
      role: 'Intern',
    },
    {
      id: 3,
      name: 'Michael Brown',
      email: 'michael.brown@example.com',
      role: 'HR',
    },
    {
      id: 4,
      name: 'Sarah Johnson',
      email: 'sarah.johnson@example.com',
      role: 'Intern',
    },
    {
      id: 5,
      name: 'David Miller',
      email: 'david.miller@example.com',
      role: 'CEO',
    },
  ];

  findAll(role?: 'CEO' | 'HR' | 'Intern') {
    if (role) {
      const rolesArray = this.users.filter((user) => user.role === role);

      if (rolesArray.length == 0)
        throw new NotFoundException(`user with role:${role} not found`);
      return rolesArray;
    }
    return this.users;
  }

  findOne(id: number) {
    const user = this.users.find((user) => user.id === id);

    if (!user) throw new NotFoundException('User not found');

    return user;
  }

  createUser(user: CreateUserDto) {
    const userByHighestId = [...this.users].sort((a, b) => b.id - a.id);
    const newUser = {
      id: userByHighestId[0].id + 1,
      ...user,
    };
    this.users.push(newUser);
    return newUser;
  }

  updateUser(id: number, updatedUser: UpdateUserDto) {
    this.users = this.users.map((user) => {
      if (user.id === id) {
        return { ...user, ...updatedUser };
      }
      return user;
    });
    return this.findOne(id);
  }

  deleteUser(id: number) {
    const removedUser = this.findOne(id);
    return this.users.filter((user) => user.id !== id);
    return removedUser;
  }
}
