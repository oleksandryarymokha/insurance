import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { Role } from './enums/role.enum';

/**
 * 1)Entity декоратор с именем таблицы в базе
 * 2) идентификатор id в БД. Чтобы ORM не вмешивался нужно настроить
 */
@Entity('users')
export class User {
  @PrimaryGeneratedColumn({ name: 'id' })
  id: number;

  @Column({ name: 'email', nullable: false, unique: true })
  email: string;

  @Column({ name: 'password', nullable: false, unique: false })
  password: string;

  @Column({ name: 'name', nullable: false, unique: false })
  name: string;

  // type: 'enum', enum: Role,   настройки связи
  // при сохранении в БД ОРМ преобразует объект в простую строку
  // при чтении БД будет происходить обратное
  @Column({ name: 'role', nullable: false, type: 'enum', enum: Role })
  role: Role;

  @Column({ name: 'active', nullable: false, unique: false })
  active: boolean;
}
