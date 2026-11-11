import { Column, Entity, PrimaryGeneratedColumn, ManyToOne, JoinColumn, Unique } from 'typeorm';
import { Event } from '../event/event.entity';
import { E_SeatStatus } from './types';

@Entity('seats')
@Unique('unique_event_seat', ['eventId', 'rowNumber', 'seatNumber'])
export class Seat {
	@PrimaryGeneratedColumn()
	id: number;

	@Column({ name: 'event_id', type: 'int' })
	eventId: number;

	@Column({ name: 'row_number', type: 'int' })
	rowNumber: number;

	@Column({ name: 'seat_number', type: 'int' })
	seatNumber: number;

	@Column({ name: 'category', type: 'varchar', length: 50 })
	category: 'parter' | 'balcony' | 'vip';

	@Column({ name: 'price', type: 'int' })
	price: number;

	@Column({ name: 'status', type: 'varchar', length: 20, default: 'available' })
	status: E_SeatStatus;

	// Новое поле: заблокировано (колонна/проход)
	@Column({ name: 'is_blocked', type: 'boolean', default: false })
	isBlocked: boolean;

	// Тип блокировки
	@Column({ name: 'block_type', type: 'varchar', length: 20, nullable: true })
	blockType: 'column' | 'gap' | null;

	@ManyToOne(() => Event, (event) => event.seats)
	@JoinColumn({ name: 'event_id' })
	event: Event;
}