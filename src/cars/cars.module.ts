import { Module } from '@nestjs/common';
import { CarsController } from './cars.controller';
import { CarsService } from './cars.service';
import { CarsRepository } from './cars.repository';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Car } from './car.entity';

@Module({
  controllers: [CarsController],
  imports: [TypeOrmModule.forFeature([Car])],
  providers: [CarsRepository, CarsService],
  exports: [CarsService],
})
export class CarsModule {}
