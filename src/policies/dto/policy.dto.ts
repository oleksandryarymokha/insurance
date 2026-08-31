import { UserDto } from 'src/users/dto/user.dto';
import { InsuranceType } from '../enums/insurance-type.enum';
import { CarDto } from 'src/cars/dto/car.dto';

export class PolicyDto {
  id: number;
  type: InsuranceType;
  holder: UserDto;
  agent: UserDto;
  cars: CarDto[];
  coverage: number;
  issuedAt: Date;
  expiresAt: Date;
}
