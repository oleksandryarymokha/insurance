import { Module } from '@nestjs/common';
import { CarsModule } from './cars/cars.module';
import { UsersModule } from './users/users.module';
import { PoliciesModule } from './policies/policies.module';

@Module({
  imports: [UsersModule, CarsModule, PoliciesModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
