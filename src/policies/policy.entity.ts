import { User } from '../users/user.entity';
import { InsuranceType } from './enums/insurance-type.enum';
import { Car } from '../cars/car.entity';
import {
  Column,
  Entity,
  JoinColumn,
  JoinTable,
  ManyToMany,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity()
export class Policy {
  @PrimaryGeneratedColumn({ name: 'id' })
  id: number;

  @Column({
    name: 'insurance_type',
    nullable: false,
    type: 'enum',
    enum: InsuranceType,
  })
  insuranceType: InsuranceType;

  @ManyToOne((): typeof User => User, { nullable: false })
  @JoinColumn({
    name: 'holder_id',
  })
  holder: User;

  @ManyToOne((): typeof User => User, { nullable: false })
  @JoinColumn({
    name: 'agent_id',
  })
  agent: User;

  @ManyToMany((): typeof Car => Car)
  @JoinTable({
    name: 'policies_cars', // название таблицы связей
    joinColumn: { name: 'policy_id', referencedColumnName: 'id' }, // объясн-т какая колонка в таблице связей является ссылкой на id в таблице policies
    inverseJoinColumn: { name: 'car_id', referencedColumnName: 'id' }, // аналогично для второго объекта
  })
  cars: Car[];

  @Column({ name: 'coverage_in_cents', nullable: false, unique: false })
  coverageInCents: number;

  @Column({ name: 'issued_at', nullable: false, unique: false })
  issuedAt: Date;

  @Column({ name: 'expires_at', nullable: false, unique: false })
  expiresAt: Date;

  @Column({ name: 'active', nullable: false, unique: false })
  active: boolean;
}
