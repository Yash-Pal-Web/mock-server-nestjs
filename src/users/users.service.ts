import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

// MOCK USER TYPE
type MockUser = {
  id: number;
  name: string;
  email: string;
  password: string;
  extra: { [key: string]: any };
  createdAt?: Date;
  updatedAt?: Date;
};

@Injectable()
export class UsersService {
  private users: MockUser[] = []; // Typed in-memory storage

  // CREATE user (mock)
  async create(dto: CreateUserDto) {
    const { name, email, password, ...extra } = dto;

    const newUser: MockUser = {
      id: Date.now(),
      name,
      email,
      password,
      extra: extra || {},
      createdAt: new Date(),
    };

    this.users.push(newUser);
    return { message: "User created (mock)", data: newUser };
  }

  // GET all users
  findAll() {
    return { message: "All users (mock)", data: this.users };
  }

  // GET single user
  async findOne(id: number) {
    const user = this.users.find((u) => u.id === id);
    if (!user) throw new NotFoundException(`User with id ${id} not found`);

    return { message: "User found (mock)", data: user };
  }

  // UPDATE user
  async update(id: number, dto: UpdateUserDto) {
    const index = this.users.findIndex((u) => u.id === id);
    if (index === -1) throw new NotFoundException(`User with id ${id} not found`);

    const existing = this.users[index];

    const { name, email, password, ...extra } = dto;

    const updatedUser: MockUser = {
      ...existing,
      name: name ?? existing.name,
      email: email ?? existing.email,
      password: password ?? existing.password,
      extra: { ...existing.extra, ...extra },
      updatedAt: new Date(),
    };

    this.users[index] = updatedUser;

    return { message: "User updated (mock)", data: updatedUser };
  }

  // DELETE user
  async remove(id: number) {
    const index = this.users.findIndex((u) => u.id === id);
    if (index === -1) throw new NotFoundException(`User with id ${id} not found`);

    this.users.splice(index, 1);

    return { message: "User deleted (mock)", id };
  }
}
