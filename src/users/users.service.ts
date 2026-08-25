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

  async getActiveUserById(id: number): Promise<User> {
    const user: User | null = await this.repository.findById(id);

    if (!user || !user.active) {
      throw Error();
    }

    return user;
  }

  async deleteUserById(id: number): Promise<void> {
    await this.repository.deleteById(id);
  }

  async updateUserById(id: number, user: User): Promise<void> {
    const foundUser = await this.repository.findById(id);
    if (foundUser) {
      foundUser.active = user.active;
      await this.repository.save(foundUser);
    }
  }

  async updateUserRoleById(id: number, role: Role): Promise<void> {
    const foundUser = await this.repository.findById(id);
    if (foundUser) {
      foundUser.role = role;
      await this.repository.save(foundUser);
    }
  }
}
