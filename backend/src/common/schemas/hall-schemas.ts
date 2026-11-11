// Типы для схемы зала
export interface HallRow {
	rowNumber: number;
	// Число = обычное место, 'gap' = проход, 'column' = колонна
	seats: (number | 'gap' | 'column')[];
}

export interface HallSection {
	name: 'parter' | 'balcony' | 'vip';
	rows: number[]; // номера рядов, входящих в секцию
	priceMultiplier: number; // множитель к базовой цене
}

export interface HallSchema {
	name: string;
	displayName: string;
	rows: HallRow[];
	sections: HallSection[];
}

// Схема 1: Концертный зал (с проходом посередине)
export const CONCERT_HALL: HallSchema = {
	name: 'concert_hall',
	displayName: 'Концертный зал',
	rows: [
		{ rowNumber: 1, seats: [1, 2, 3, 4, 5, 'gap', 6, 7, 8, 9, 10] },
		{ rowNumber: 2, seats: [1, 2, 3, 4, 5, 'gap', 6, 7, 8, 9, 10] },
		{ rowNumber: 3, seats: [1, 2, 3, 4, 5, 'gap', 6, 7, 8, 9, 10] },
		{ rowNumber: 4, seats: [1, 2, 3, 4, 5, 'gap', 6, 7, 8, 9, 10] },
		{ rowNumber: 5, seats: [1, 2, 3, 4, 5, 'gap', 6, 7, 8, 9, 10] },
		{ rowNumber: 6, seats: [1, 2, 3, 4, 'gap', 5, 6, 7, 8] },
		{ rowNumber: 7, seats: [1, 2, 3, 4, 'gap', 5, 6, 7, 8] },
		{ rowNumber: 8, seats: [1, 2, 3, 4, 'gap', 5, 6, 7, 8] },
	],
	sections: [
		{ name: 'parter', rows: [1, 2, 3, 4, 5], priceMultiplier: 1 },
		{ name: 'balcony', rows: [6, 7, 8], priceMultiplier: 0.7 },
	],
};

// Схема 2: Театр (с колоннами по бокам)
export const THEATER_HALL: HallSchema = {
	name: 'theater',
	displayName: 'Театральный зал',
	rows: [
		{ rowNumber: 1, seats: ['column', 1, 2, 3, 4, 5, 6, 7, 8, 'column'] },
		{ rowNumber: 2, seats: ['column', 1, 2, 3, 4, 5, 6, 7, 8, 'column'] },
		{ rowNumber: 3, seats: ['column', 1, 2, 3, 4, 5, 6, 7, 8, 'column'] },
		{ rowNumber: 4, seats: ['column', 1, 2, 3, 4, 5, 6, 7, 8, 'column'] },
		{ rowNumber: 5, seats: [1, 2, 3, 4, 'gap', 5, 6, 7, 8] },
		{ rowNumber: 6, seats: [1, 2, 3, 4, 'gap', 5, 6, 7, 8] },
		{ rowNumber: 7, seats: [1, 2, 3, 'gap', 4, 5, 6] },
		{ rowNumber: 8, seats: [1, 2, 3, 'gap', 4, 5, 6] },
	],
	sections: [
		{ name: 'parter', rows: [1, 2, 3, 4, 5], priceMultiplier: 1 },
		{ name: 'balcony', rows: [6, 7, 8], priceMultiplier: 0.75 },
	],
};

// Схема 3: Клуб (маленький, без проходов)
export const CLUB_HALL: HallSchema = {
	name: 'club',
	displayName: 'Клуб',
	rows: [
		{ rowNumber: 1, seats: [1, 2, 3, 4, 5, 6, 7, 8] },
		{ rowNumber: 2, seats: [1, 2, 3, 4, 5, 6, 7, 8] },
		{ rowNumber: 3, seats: [1, 2, 3, 4, 5, 6, 7, 8] },
		{ rowNumber: 4, seats: [1, 2, 3, 4, 5, 6] },
		{ rowNumber: 5, seats: [1, 2, 3, 4, 5, 6] },
	],
	sections: [
		{ name: 'parter', rows: [1, 2, 3, 4, 5], priceMultiplier: 1 },
	],
};

// Схема 4: Кинотеатр (с VIP-зоной впереди)
export const CINEMA_HALL: HallSchema = {
	name: 'cinema',
	displayName: 'Кинотеатр',
	rows: [
		{ rowNumber: 1, seats: [1, 2, 3, 4, 5, 6, 7, 8] },
		{ rowNumber: 2, seats: [1, 2, 3, 4, 5, 6, 7, 8] },
		{ rowNumber: 3, seats: [1, 2, 3, 4, 5, 6, 7, 8] },
		{ rowNumber: 4, seats: [1, 2, 3, 4, 'gap', 5, 6, 7, 8] },
		{ rowNumber: 5, seats: [1, 2, 3, 4, 'gap', 5, 6, 7, 8] },
		{ rowNumber: 6, seats: [1, 2, 3, 4, 'gap', 5, 6, 7, 8] },
		{ rowNumber: 7, seats: [1, 2, 3, 4, 'gap', 5, 6, 7, 8] },
		{ rowNumber: 8, seats: [1, 2, 3, 4, 'gap', 5, 6, 7, 8] },
		{ rowNumber: 9, seats: [1, 2, 3, 4, 'gap', 5, 6, 7, 8] },
		{ rowNumber: 10, seats: [1, 2, 3, 4, 'gap', 5, 6, 7, 8] },
	],
	sections: [
		{ name: 'vip', rows: [1, 2, 3], priceMultiplier: 1.5 },
		{ name: 'parter', rows: [4, 5, 6], priceMultiplier: 1 },
		{ name: 'balcony', rows: [7, 8, 9, 10], priceMultiplier: 0.7 },
	],
};

// Схема 5: Большой зал (фестиваль, много рядов)
export const FESTIVAL_HALL: HallSchema = {
	name: 'festival',
	displayName: 'Фестивальная площадка',
	rows: [
		{ rowNumber: 1, seats: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] },
		{ rowNumber: 2, seats: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] },
		{ rowNumber: 3, seats: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] },
		{ rowNumber: 4, seats: [1, 2, 3, 4, 5, 6, 'gap', 7, 8, 9, 10, 11, 12] },
		{ rowNumber: 5, seats: [1, 2, 3, 4, 5, 6, 'gap', 7, 8, 9, 10, 11, 12] },
		{ rowNumber: 6, seats: [1, 2, 3, 4, 5, 6, 'gap', 7, 8, 9, 10, 11, 12] },
		{ rowNumber: 7, seats: [1, 2, 3, 4, 5, 6, 'gap', 7, 8, 9, 10, 11, 12] },
		{ rowNumber: 8, seats: [1, 2, 3, 4, 5, 6, 'gap', 7, 8, 9, 10, 11, 12] },
		{ rowNumber: 9, seats: [1, 2, 3, 4, 5, 'gap', 6, 7, 8, 9, 10] },
		{ rowNumber: 10, seats: [1, 2, 3, 4, 5, 'gap', 6, 7, 8, 9, 10] },
		{ rowNumber: 11, seats: [1, 2, 3, 4, 5, 'gap', 6, 7, 8, 9, 10] },
		{ rowNumber: 12, seats: [1, 2, 3, 4, 5, 'gap', 6, 7, 8, 9, 10] },
	],
	sections: [
		{ name: 'vip', rows: [1, 2, 3], priceMultiplier: 2 },
		{ name: 'parter', rows: [4, 5, 6, 7, 8], priceMultiplier: 1 },
		{ name: 'balcony', rows: [9, 10, 11, 12], priceMultiplier: 0.6 },
	],
};

// Все доступные схемы
export const HALL_SCHEMAS: HallSchema[] = [
	CONCERT_HALL,
	THEATER_HALL,
	CLUB_HALL,
	CINEMA_HALL,
	FESTIVAL_HALL,
];

// Получить схему по имени
export const getSchemaByName = (name: string): HallSchema | undefined => {
	return HALL_SCHEMAS.find(s => s.name === name);
};