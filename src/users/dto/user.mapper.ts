import { Injectable } from '@nestjs/common';
import { UserDto } from './user.dto';
import { User } from '../user.entity';

@Injectable()
export class UsersMapper {
  mapEntityToDto(entity: User): UserDto {
    // на случай если передали пустую сущность по ошибке
    // if (!entity) return null;

    const dto: UserDto = new UserDto();
    dto.id = entity.id;
    dto.name = entity.name;
    dto.role = entity.role;

    return dto;
  }
}
