import { User } from "src/users/user.entity";
import { InsuranceType } from "./enum/insurance-type.enum";
import { Car } from "src/cars/car.entity";

export class Policy {
  id: number;
  insuranceType: InsuranceType;
  holder: User;
  agent: User;
  cars: Car[];
  coverageInCents: number;
  issuedAt: Date;
  expiresAt: Date;
  active: boolean;
}
