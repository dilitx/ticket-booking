export interface Event {
	id: string;
	title: string;
	description: string;
	date: string;
	venue: string;
	image_url: string;
	total_seats: number;
	base_price: number;
	category: string;
}

export interface Seat {
	id: string;
	event_id: string;
	row_number: number;
	seat_number: number;
	category: 'parter' | 'balcony';
	price: number;
	status: 'available' | 'reserved' | 'sold';
}

export interface CartItem {
	event: Event;
	seat: Seat;
}

export interface User {
	id: string;
	email: string;
	full_name: string;
}

export interface Order {
	id: string;
	user_id: string;
	user_email?: string;
	user_name?: string;
	user_phone?: string;
	items: CartItem[];
	total_amount: number;
	total_amount_before_discount?: number;
	discount?: number;
	status: 'paid' | 'cancelled' | 'refunded';
	created_at: string;
}

export interface Review {
	id: string;
	event_id: string;
	user_name: string;
	rating: number;
	comment: string;
	created_at: string;
}