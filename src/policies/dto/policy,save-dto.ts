import { ApiProperty } from '@nestjs/swagger';
import { InsuranceType } from '../enums/insurance-type.enum';

export class PolicyDto {
  @ApiProperty()
  type: InsuranceType;
  @ApiProperty()
  holderId: number;
  @ApiProperty()
  agentId: number;
  @ApiProperty()
  coverage: number;
  @ApiProperty()
  issuedAt: Date;
  @ApiProperty()
  expiresAt: Date;
}
