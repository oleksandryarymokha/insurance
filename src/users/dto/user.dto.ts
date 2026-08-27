import { Role } from '../enums/role.enum';

export class UserDto {
  id: number;
  name: string;
  role: Role;
}
