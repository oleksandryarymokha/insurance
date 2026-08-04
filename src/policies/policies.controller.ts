import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, ParseEnumPipe, ParseIntPipe, Patch, Post } from "@nestjs/common";
import { Policy } from "./policy.entity";
import { User } from "src/users/user.entity";
import { InsuranceType } from "./enum/insurance-type.enum";
import { Role } from "src/users/enum/role.enum";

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

  @Post()
  create(@Body() policy: Policy): Policy {
    // TODO: принять тело запроса и извлечь данные
    return policy;
  }

  @Get()
  getAllPolicies(): Policy[] {
    // TODO: запросить у сервиса всех пользователей
    const policy = new Policy();
    policy.insuranceType = InsuranceType.CASCO;
    const kolia = new User();
    kolia.name = 'Николай';
    kolia.email = 'kolia@mail.com';
    kolia.role = Role.CUSTOMER;
    policy.holder = kolia;
    return [policy, new Policy()];
  }

  // GET localhost:3000/users?id=7 -> @Query('id', ParseIntPipe)
  // GET localhost:3000/users/7 -> предпочтительный для id @Param('id', ParseIntPipe)
  @Get(':id')
  getPolicyById(@Param('id', ParseIntPipe) id: number): Policy {
    const policy = new Policy();
    policy.insuranceType = InsuranceType.CASCO;
    const kolia = new User();
    kolia.name = 'Николай';
    kolia.email = 'kolia@mail.com';
    kolia.role = Role.CUSTOMER;
    policy.holder = kolia;
    return policy;
  }

  @Patch(':id')
  @HttpCode(HttpStatus.NO_CONTENT )
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() policy: Policy
  ): void {
    console.log(`Patched policy with id ${id}`);
    console.log(`Update New coverage ${policy.coverageInCents}`);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  deleteUserById(@Param('id', ParseIntPipe) id: number): void {
    console.log(`Deleted policy with id ${id}`);
  }

}
