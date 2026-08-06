import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { User } from '../users/user.entity';

@Entity('cars')
export class Car {
  @PrimaryGeneratedColumn({ name: 'id' })
  id: number;
  @Column({ name: 'brand', nullable: false, unique: false })
  brand: string;
  @Column({ name: 'model', nullable: false, unique: false })
  model: string;
  @Column({ name: 'year', nullable: false, unique: false })
  year: number;
  @Column({ name: 'vin', nullable: false, unique: false })
  vin: string;
  @Column({ name: 'color', nullable: false, unique: true })
  color: string;
  @Column({ name: 'owner', nullable: false, unique: false })
  owner: User;
  @Column({ name: 'active', nullable: false, unique: false })
  active: boolean;
}
