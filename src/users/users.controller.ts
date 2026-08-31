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
import { Role } from './enums/role.enum';
import { UsersService } from './users.service';
import { UserDto } from './dto/user.dto';
import { UserSaveDto } from './dto/user.save-dto';
import { UserUpdateDto } from './dto/user.update-dto';
import { ApiOkResponse } from '@nestjs/swagger';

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
  @ApiOkResponse({
    type: UserDto,
  })
  async create(@Body() userSaveDto: UserSaveDto): Promise<UserDto> {
    // TODO: принять тело запроса и извлечь данные
    // return user;
    return await this.service.create(userSaveDto);
  }

  @Get()
  @ApiOkResponse({
    type: UserDto,
    isArray: true,
  })
  async getUsers(): Promise<UserDto[]> {
    return this.service.getAllActiveUsers();
  }

  // GET localhost:3000/users?id=7 -> @Query('id', ParseIntPipe)
  // GET localhost:3000/users/7 -> предпочтительный для id @Param('id', ParseIntPipe)
  @Get(':id')
  @ApiOkResponse({
    type: UserDto,
  })
  async getUserById(@Param('id', ParseIntPipe) id: number): Promise<UserDto> {
    return this.service.getActiveUserById(id);
  }

  @Patch(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() userUpdateDto: UserUpdateDto,
  ): Promise<void> {
    await this.service.updateById(id, userUpdateDto);
  }

  @Delete(':id')
  @ApiOkResponse({
    type: 'void',
  })
  @HttpCode(HttpStatus.NO_CONTENT)
  async deleteUserById(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.service.deleteUserById(id);
  }

  // PATCH localhost:3000/users/4/set-role/ADMIN
  @Patch(':id/set-role/:role')
  @HttpCode(HttpStatus.NO_CONTENT)
  async setRole(
    @Param('id', ParseIntPipe) id: number,
    @Param('role', new ParseEnumPipe(Role)) role: Role,
  ): Promise<void> {
    await this.service.sestRoleById(id, role);
  }
}
