import { Injectable } from '@nestjs/common';
import { CarsRepository } from './cars.repository';
import { Car } from './car.entity';
import { UsersService } from 'src/users/users.service';
import { CarDto } from './dto/car.dto';
import { CarsMapper } from './dto/cars.mapper';
import { CarSaveDto } from './dto/car.save-dto';

@Injectable()
export class CarsService {
  constructor(
    private readonly repository: CarsRepository,
    private readonly usersServive: UsersService,
    private readonly mapper: CarsMapper,
  ) {}

  async create(car: CarSaveDto): Promise<CarDto> {
    const entity: Car = this.mapper.mapDtoToEntity(car);
    entity.active = true;
    await this.repository.save(entity);
    return this.mapper.mapEntityToDto(entity);
  }

  async getAllActiveCars(): Promise<CarDto[]> {
    return this.mapper.mapEntityListToDtoList(
      await this.repository.findAllActive(),
    );
  }

  async getCarById(id): Promise<CarDto> {
    const car: Car | null = await this.repository.findById(id);
    if (!car) throw Error();
    return this.mapper.mapEntityToDto(car);
  }

  async getActiveEntityById(id: number): Promise<Car> {
    const car: Car | null = await this.repository.findById(id);

    if (!car || !car.active) {
      throw Error();
    }

    return car;
  }

  async getActiveCarById(id: number): Promise<CarDto> {
    return this.mapper.mapEntityToDto(await this.getActiveEntityById(id));
  }

  async updateCarColorById(id: number, car: Car): Promise<void> {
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
    const foundCar = await this.getActiveEntityById(id);
    const owner = await this.usersServive.getActiveEntityById(ownerId);
    foundCar.owner = owner;
    await this.repository.save(foundCar);
  }
}
