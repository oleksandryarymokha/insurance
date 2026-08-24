import { Injectable } from '@nestjs/common';
import { UsersRepository } from './users.repository';
import { User } from './user.entity';
import { Role } from './enums/role.enum';

@Injectable()
export class UsersService {
  constructor(private readonly repository: UsersRepository) {}

  async create(user: User): Promise<User> {
    user.role = Role.CUSTOMER;
    user.active = true;
    return this.repository.save(user);
  }

  async getAllActiveUsers(): Promise<User[]> {
    return this.repository.findAllActive();
  }

  async getUserById(id: number): Promise<User | null> {
    return this.repository.findById(id);
  }

  async deleteUserById(id): Promise<void> {
    await this.deleteUserById(id);
  }
}
