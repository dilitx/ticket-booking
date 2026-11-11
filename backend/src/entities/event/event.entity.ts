import { Column, Entity, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, OneToMany } from 'typeorm';
import { E_EventStatus } from './types';
import { Booking } from '../booking/booking.entity';
import { Seat } from '../seat/seat.entity';

@Entity('events')
export class Event {
	@PrimaryGeneratedColumn()
	id: number;

	@Column({ name: 'title', type: 'varchar', length: 255 })
	title: string;

	@Column({ name: 'description', type: 'text', nullable: true })
	description: string | null;

	@Column({ name: 'date', type: 'timestamp' })
	date: Date;

	@Column({ name: 'venue', type: 'varchar', length: 255 })
	venue: string;

	@Column({ name: 'image_url', type: 'varchar', length: 500, nullable: true })
	imageUrl: string | null;

	@Column({ name: 'total_seats', type: 'int' })
	totalSeats: number;

	@Column({ name: 'base_price', type: 'int' })
	basePrice: number;

	@Column({ name: 'category', type: 'varchar', length: 100 })
	category: string;

	@Column({ name: 'organizer_id', type: 'int' })
	organizerId: number;

	@Column({ name: 'status', type: 'varchar', length: 20, default: 'active' })
	status: E_EventStatus;

	@OneToMany(() => Booking, (booking) => booking.event)
	bookings: Booking[];

	@CreateDateColumn({ name: 'created_at' })
	createdAt: Date;

	@UpdateDateColumn({ name: 'updated_at' })
	updatedAt: Date;

	@OneToMany(() => Seat, (seat) => seat.event)
	seats: Seat[];
	
	@Column({ name: 'schema_name', type: 'varchar', length: 50, default: 'concert_hall' })
	schemaName: string;
}