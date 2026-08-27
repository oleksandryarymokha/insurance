import { Injectable } from '@nestjs/common';
import { CarsRepository } from './cars.repository';
import { Car } from './car.entity';
import { UsersService } from 'src/users/users.service';

@Injectable()
export class CarsService {
  constructor(
    private readonly repository: CarsRepository,
    private readonly usersServive: UsersService,
  ) {}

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

  async updateCarById(id: number, car: Car): Promise<void> {
    const foundCar = await this.repository.findById(id);
    if (foundCar) {
      foundCar.color = car.color;
      await this.repository.save(foundCar);
    }
  }

  async deleteCarById(id): Promise<void> {
    await this.repository.findById(id);
  }

  async setOwner(id: number, ownerId: number): Promise<void> {
    const foundCar = await this.getActiveCarById(id);
    const owner = await this.usersServive.getActiveEntityById(ownerId);
    foundCar.owner = owner;
    await this.repository.save(foundCar);
  }
}
