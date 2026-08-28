import { Injectable } from '@nestjs/common';
import { UsersRepository } from './users.repository';
import { User } from './user.entity';
import { Role } from './enums/role.enum';
import { UserDto } from './dto/user.dto';
import { UsersMapper } from './dto/user.mapper';
import { UserSaveDto } from './dto/user.save-dto';
import { UserUpdateDto } from './dto/user.update-dto';

@Injectable()
export class UsersService {
  constructor(
    private readonly repository: UsersRepository,
    private readonly mapper: UsersMapper,
  ) {}

  async create(userSaveDto: UserSaveDto): Promise<UserDto> {
    // метод получает дто
    // но т.к. надо отдавать savedto
    // а внутри надо работать с чистой сущньстью
    const entity: User = this.mapper.mapDtoToEntity(userSaveDto);
    entity.role = Role.CUSTOMER;
    entity.active = true;
    await this.repository.save(entity);
    return this.mapper.mapEntityToDto(entity);
  }

  async getAllActiveUsers(): Promise<UserDto[]> {
    const users: User[] = await this.repository.findAllActive();
    return this.mapper.mapEntityListToDtoList(users);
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

  async updateById(id: number, userUpdateDto: UserUpdateDto): Promise<void> {
    const foundUser: User | null = await this.repository.findById(id);
    if (foundUser) {
      foundUser.name = userUpdateDto.newName;
      await this.repository.save(foundUser);
    }
  }

  async restoreById(id: number): Promise<void> {
    const foundUser: User | null = await this.repository.findById(id);
    if (foundUser) {
      foundUser.active = true;
      await this.repository.save(foundUser);
    }
  }

  async sestRoleById(id: number, role: Role): Promise<void> {
    const foundUser = await this.getActiveEntityById(id);
    foundUser.role = role;
    await this.repository.save(foundUser);
  }
}
