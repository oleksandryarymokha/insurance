import { Injectable } from '@nestjs/common';
import { UserDto } from './user.dto';
import { User } from '../user.entity';
import { UserSaveDto } from './user.save-dto';

@Injectable()
export class UsersMapper {
  mapEntityToDto(entity: User): UserDto {
    // на случай если передали пустую сущность по ошибке
    if (!entity) return new UserDto();

    const dto: UserDto = new UserDto();
    dto.id = entity.id;
    dto.name = entity.name;
    dto.role = entity.role;

    return dto;
  }

  mapDtoToEntity(saveDto: UserSaveDto): User {
    const entity: User = new User();
    entity.email = saveDto.email;
    entity.password = saveDto.password;
    entity.name = saveDto.name;

    return entity;
  }

  mapEntityListToDtoList(entityList: User[]): UserDto[] {
    return entityList.map((user: User): UserDto => this.mapEntityToDto(user));
  }
}
