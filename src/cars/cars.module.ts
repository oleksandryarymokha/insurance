import { Module } from '@nestjs/common';
import { CarsController } from './cars.controller';
import { CarsService } from './cars.service';
import { CarsRepository } from './cars.repository';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Car } from './car.entity';
import { UsersModule } from 'src/users/users.module';
import { CarsMapper } from './dto/cars.mapper';

@Module({
  controllers: [CarsController],
  imports: [TypeOrmModule.forFeature([Car]), UsersModule],
  providers: [CarsRepository, CarsService, CarsMapper],
  exports: [CarsService],
})
export class CarsModule {}
