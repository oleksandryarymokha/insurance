import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { Car } from './car.entity';
import { CarsService } from './cars.service';
import { CarDto } from './dto/car.dto';
import { CarSaveDto } from './dto/car.save-dto';

@Controller('cars')
export class CarsController {
  constructor(private readonly service: CarsService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() car: CarSaveDto): Promise<CarDto> {
    return await this.service.create(car);
  }

  @Get()
  @HttpCode(HttpStatus.OK)
  async getAllCars(): Promise<CarDto[]> {
    return this.service.getAllActiveCars();
  }

  @Get(':id')
  @HttpCode(HttpStatus.OK)
  async getCarById(@Param('id', ParseIntPipe) id: number): Promise<CarDto> {
    return this.service.getActiveCarById(id);
  }

  @Patch(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async updateCarById(
    @Param('id', ParseIntPipe) id: number,
    @Body() car: Car,
  ): Promise<void> {
    await this.service.updateCarColorById(id, car);
  }

  @Delete(':id')
  async deleteCarById(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.service.deleteCarById(id);
  }

  @Patch(':id/set-owner/:userId')
  @HttpCode(HttpStatus.NO_CONTENT)
  async setOwner(
    @Param('id', ParseIntPipe) id: number,
    @Param('userId', ParseIntPipe) userId: number,
  ): Promise<void> {
    await this.service.setOwner(id, userId);
  }
}
