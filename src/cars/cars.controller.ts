import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, ParseIntPipe, Patch, Post } from "@nestjs/common";
import { Car } from "./car.entity";

@Controller('cars')
export class CarsController {
  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() car: Car): Car {
    console.log(car);
    return car;
  }
  
  @Get()
  @HttpCode(HttpStatus.OK)
  getAllCars(): Car[] {
    const lanosBotle = new Car();
    lanosBotle.brand = 'Daewoo';
    lanosBotle.model = 'Lanos';
    lanosBotle.color = 'green';
    return [lanosBotle];
  }

  @Get(':id')
  @HttpCode(HttpStatus.OK)
  getCarById(@Param('id', ParseIntPipe) id: number): Car {
    const lanosBotle = new Car();
    lanosBotle.brand = 'Daewoo';
    lanosBotle.model = 'Lanos';
    lanosBotle.color = 'green';
    console.log(typeof id);
    return lanosBotle;
  }

  @Patch(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  updateCarById(
      @Param('id', ParseIntPipe) id: number,
      @Body() car: Car,
    ): void {
      console.log(`Updated car color ${car.color}, ${car.year} year, id ${id}`);
  }

  @Delete(':id')
  deleteCarById(@Param('id', ParseIntPipe) id: number): void {
    console.log(`Removed car with id ${id}`);
  }

  @Patch(':id/set-owner/:userId')
  @HttpCode(HttpStatus.NO_CONTENT)
  setOwner(
    @Param('id', ParseIntPipe) id: number,
    @Param('userId', ParseIntPipe) userId: number,
  ): void {
    console.log(`Set new owner with id ${userId} for car with id ${id}`);
  }
}
