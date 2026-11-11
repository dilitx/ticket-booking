export const formatPhone = (value: string): string => {
	const digits = value.replace(/\D/g, '');

	if (!digits) return '';

	let cleanedDigits = digits;
	if (digits.startsWith('8') || digits.startsWith('7')) {
		cleanedDigits = digits.slice(1);
	}

	const limitedDigits = cleanedDigits.slice(0, 10);

	let formatted = '+7';
	
	if (limitedDigits.length > 0) {
		formatted += ` (${limitedDigits.slice(0, 3)}`;
	}
	
	if (limitedDigits.length >= 3) {
		formatted += `) ${limitedDigits.slice(3, 6)}`;
	}
	
	if (limitedDigits.length >= 6) {
		formatted += `-${limitedDigits.slice(6, 8)}`;
	}
	
	if (limitedDigits.length >= 8) {
		formatted += `-${limitedDigits.slice(8, 10)}`;
	}

	return formatted;
};