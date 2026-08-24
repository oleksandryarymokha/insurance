import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseEnumPipe,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { User } from './user.entity';
import { Role } from './enums/role.enum';
import { UsersService } from './users.service';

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
@Controller('users')
export class UsersController {
  // для начала реализовать CRUD операции с базой
  constructor(private readonly service: UsersService) {}

  @Post()
  async create(@Body() user: User): Promise<User | void> {
    // TODO: принять тело запроса и извлечь данные
    // return user;
    await this.service.create(user);
  }

  @Get()
  getUsers(): User[] {
    // TODO: запросить у сервиса всех пользователей
    const kolia = new User();
    kolia.name = 'Николай';
    kolia.email = 'kolia@mail.com';
    kolia.role = Role.CUSTOMER;
    return [kolia, new User()];
  }

  // GET localhost:3000/users?id=7 -> @Query('id', ParseIntPipe)
  // GET localhost:3000/users/7 -> предпочтительный для id @Param('id', ParseIntPipe)
  @Get(':id')
  getUserById(@Param('id', ParseIntPipe) id: number): User {
    // TODO: запросить у сервиса всех пользователей
    const kolia = new User();
    kolia.name = 'Николай';
    kolia.email = 'kolia@mail.com';
    kolia.role = Role.CUSTOMER;
    return kolia;
  }

  @Patch(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  update(@Param('id', ParseIntPipe) id: number, @Body() user: User): void {
    console.log(`Patched user with id ${id}`);
    console.log(`New name ${user.name}`);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  deleteUserById(@Param('id', ParseIntPipe) id: number): void {
    console.log(`Deleted user with id ${id}`);
  }

  // PATCH localhost:3000/users/4/set-role/ADMIN
  @Patch(':id/set-role/:role')
  @HttpCode(HttpStatus.NO_CONTENT)
  setRole(
    @Param('id', ParseIntPipe) id: number,
    @Param('role', new ParseEnumPipe(Role)) role: Role,
  ): void {
    console.log(`Id ${id}`);
    console.log(`Role ${role}`);
  }
}
