import { Module } from '@nestjs/common';
import { PoliciesController } from './policies.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Policy } from './policy.entity';
import { PoliciesRepository } from './policies.repository';
import { PoliciesService } from './policies.service';
import { CarsService } from 'src/cars/cars.service';

@Module({
  controllers: [PoliciesController],
  imports: [TypeOrmModule.forFeature([Policy]), CarsService],
  providers: [PoliciesRepository, PoliciesService],
})
export class PoliciesModule {}
