import { Injectable } from '@nestjs/common';
import { CarsRepository } from './cars.repository';
import { Car } from './car.entity';

@Injectable()
export class CarsService {
  constructor(private readonly repository: CarsRepository) {}

  async create(car: Car): Promise<Car> {
    car.active = true;
    return await this.repository.save(car);
  }

  async getAllActiveCars(): Promise<Car[]> {
    return await this.repository.findAllActive();
  }

  async getCarById(id): Promise<Car | null> {
    return await this.repository.findById(id);
  }

  async getActiveCarById(id: number): Promise<Car> {
    const car: Car | null = await this.repository.findById(id);

    if (!car || !car.active) {
      throw Error();
    }

    return car;
  }
}
