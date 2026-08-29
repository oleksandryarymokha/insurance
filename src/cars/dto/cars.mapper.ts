import { Injectable } from '@nestjs/common';
import { CarDto } from './car.dto';
import { Car } from '../car.entity';
import { UsersMapper } from 'src/users/dto/user.mapper';
import { CarSaveDto } from './car.save-dto';

@Injectable()
export class CarsMapper {
  constructor(private readonly usersMapper: UsersMapper) {}

  mapEntityToDto(entity: Car): CarDto {
    const carDto: CarDto = new CarDto();
    carDto.id = entity.id;
    carDto.brand = entity.brand;
    carDto.model = entity.model;
    carDto.year = entity.year;
    carDto.vin = entity.vin;
    carDto.color = entity.color;
    //carDto.owner = entity.owner
    // ? this.usersMapper.mapEntityToDto(entity.owner)
    // : null;

    return carDto;
  }

  mapDtoToEntity(saveDto: CarSaveDto): Car {
    const entity: Car = new Car();
    entity.brand = saveDto.brand;
    entity.model = saveDto.model;
    entity.year = saveDto.year;
    entity.vin = saveDto.vin;
    entity.color = saveDto.color;

    return entity;
  }

  mapEntityListToDtoList(entityList: Car[]): CarDto[] {
    if (!entityList) return [];
    return entityList.map((car: Car): CarDto => this.mapEntityToDto(car));
  }
}
