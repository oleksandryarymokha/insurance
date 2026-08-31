import { ApiProperty } from '@nestjs/swagger';
import { Role } from '../enums/role.enum';

export class UserDto {
  @ApiProperty()
  id: number;
  @ApiProperty()
  name: string;
  @ApiProperty()
  role: Role;
}
