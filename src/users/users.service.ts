import { Injectable } from '@nestjs/common';
import { UsersRepository } from './users.repository';
import { User } from './user.entity';
import { Role } from './enums/role.enum';
import { UserDto } from './dto/user.dto';
import { UsersMapper } from './dto/user.mapper';

@Injectable()
export class UsersService {
  constructor(
    private readonly repository: UsersRepository,
    private readonly mapper: UsersMapper,
  ) {}

  async create(user: User): Promise<User> {
    user.role = Role.CUSTOMER;
    user.active = true;
    return this.repository.save(user);
  }

  async getAllActiveUsers(): Promise<User[]> {
    return this.repository.findAllActive();
  }

  async getActiveEntityById(id: number): Promise<User> {
    const user: User | null = await this.repository.findById(id);
    if (!user || !user.active) {
      throw new Error();
    }
    return user;
  }

  async getActiveUserById(id: number): Promise<UserDto> {
    const user: User = await this.getActiveEntityById(id);
    return this.mapper.mapEntityToDto(user);
  }

  async deleteUserById(id: number): Promise<void> {
    const user: User = await this.getActiveEntityById(id);
    user.active = false;
    await this.repository.save(user);
  }

  async restoreById(id: number, user: User): Promise<void> {
    const foundUser = await this.repository.findById(id);
    if (foundUser) {
      foundUser.active = user.active;
      await this.repository.save(foundUser);
    }
  }

  async sestRoleById(id: number, role: Role): Promise<void> {
    const foundUser = await this.getActiveEntityById(id);
    foundUser.role = role;
    await this.repository.save(foundUser);
  }
}
