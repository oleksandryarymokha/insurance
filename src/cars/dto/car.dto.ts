import { ApiProperty } from '@nestjs/swagger';
import { UserDto } from 'src/users/dto/user.dto';

// внутри DTO могут быть только другие DTO
export class CarDto {
  @ApiProperty()
  id: number;
  @ApiProperty()
  brand: string;
  @ApiProperty()
  model: string;
  @ApiProperty()
  year: number;
  @ApiProperty()
  vin: string;
  @ApiProperty()
  color: string;
  @ApiProperty()
  owner: UserDto; // сдесь нельзя использовать чистую сущьность
}
