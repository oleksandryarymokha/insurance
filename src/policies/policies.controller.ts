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
import { Policy } from './policy.entity';
import { User } from '../users/user.entity';
import { InsuranceType } from './enums/insurance-type.enum';
import { Role } from '../users/enums/role.enum';
import { PoliciesService } from './policies.service';

/**
 * СОЗДАНИЕ КОНТРОЛЛЕРА
 * 1) Создать экспортируемый класс
 * 2) Навесить на класс контроллер с указанием ресурса для которого он используется
 * 3) Создать методы класса.
 * 4) На м-ды класса навесить декораторы указывающие HTTP-методы(с параметрами запроса)
 * 5) В сигнатуре ф-и указать принимаемые параметры
 * 6) Навесить соответсвующие декораторы на параметры
 * 7) Если н-мо преобр. типы то добавить соотв-е Pipe
 * 8) В файле модуля передать декоратору объект со свойством controllers
 *    массив с классом контроллера в качестве параметра вызова
 */
@Controller('policies')
export class PoliciesController {
  // для начала реализовать CRUD операции с базой
  constructor(private readonly service: PoliciesService) {}

  @Post()
  create(@Body() policy: Policy): Promise<Policy> {
    // TODO: принять тело запроса и извлечь данные
    return this.service.create(policy);
  }

  @Get()
  async getAll(): Promise<Policy[]> {
    return await this.service.getAllActivePolicies();
  }

  // GET localhost:3000/users?id=7 -> @Query('id', ParseIntPipe)
  // GET localhost:3000/users/7 -> предпочтительный для id @Param('id', ParseIntPipe)
  @Get(':id')
  async getPolicyById(@Param('id', ParseIntPipe) id: number): Promise<Policy> {
    return await this.service.getActivePolicyById(id);
  }

  @Patch(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() policy: Policy,
  ): Promise<void> {
    console.log(`Patched policy with id ${id}`);
    console.log(`Update New coverage ${policy.coverageInCents}`);
    await this.service.updatePolicyById(id, policy);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  deleteUserById(@Param('id', ParseIntPipe) id: number): void {
    console.log(`Deleted policy with id ${id}`);
  }
}
