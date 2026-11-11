import { Column, Entity, PrimaryGeneratedColumn, OneToMany } from 'typeorm';
import { E_Gender, E_Role } from './types';
import { Booking } from '../booking/booking.entity';

@Entity('users')
export class User {
	@PrimaryGeneratedColumn()
	id: number;

	@Column({ name: 'email', type: 'varchar', unique: true })
	email: string;

	@Column({ name: 'password', type: 'varchar' })
	password: string;

	@Column({ name: 'name_first', type: 'varchar' })
	nameFirst: string;

	@Column({ name: 'name_last', type: 'varchar' })
	nameLast: string;

	@Column({ name: 'birth_date', type: 'timestamp', nullable: true })
	birthDate: Date | null;

	@Column({ name: 'gender', type: 'varchar', length: 10, nullable: true })
	gender: E_Gender;

	@Column({ name: 'role', type: 'varchar', length: 20, default: 'user' })
	role: E_Role;

	@OneToMany(() => Booking, (booking: Booking) => booking.user)
	bookings: Booking[];
}