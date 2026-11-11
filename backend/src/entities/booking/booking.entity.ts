import { Column, Entity, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn, Unique } from 'typeorm';
import { Event } from '../event/event.entity';
import { User } from '../user/user.entity';
import { Seat } from '../seat/seat.entity';
import { E_BookingStatus } from './types';

@Entity('bookings')
@Unique('unique_user_event_seat', ['userId', 'eventId', 'seatId'])
export class Booking {
	@PrimaryGeneratedColumn()
	id: number;

	@Column({ name: 'user_id', type: 'int' })
	userId: number;

	@Column({ name: 'event_id', type: 'int' })
	eventId: number;

	@Column({ name: 'seat_id', type: 'int', nullable: true })
	seatId: number | null;

	@Column({ name: 'seats_count', type: 'int', default: 1 })
	seatsCount: number;

	@Column({ name: 'total_price', type: 'int' })
	totalPrice: number;

	@Column({ name: 'status', type: 'varchar', length: 20, default: 'active' })
	status: E_BookingStatus;
	
	@ManyToOne(() => User)
	@JoinColumn({ name: 'user_id' })
	user: User;

	@ManyToOne(() => Event, (event) => event.bookings)
	@JoinColumn({ name: 'event_id' })
	event: Event;

	@ManyToOne(() => Seat, { nullable: true })
	@JoinColumn({ name: 'seat_id' })
	seat: Seat | null;

	@CreateDateColumn({ name: 'created_at' })
	createdAt: Date;

	@UpdateDateColumn({ name: 'updated_at' })
	updatedAt: Date;
}