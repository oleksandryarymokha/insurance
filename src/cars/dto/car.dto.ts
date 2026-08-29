import { UserDto } from 'src/users/dto/user.dto';

// внутри DTO могут быть только другие DTO
export class CarDto {
  id: number;
  brand: string;
  model: string;
  year: number;
  vin: string;
  color: string;
  owner: UserDto; // сдесь нельзя использовать чистую сущьность
}
