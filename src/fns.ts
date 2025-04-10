export function choice<T>(items: T[]): T {
	if (items.length === 0) {
		throw new Error("Cannot choose from empty list without fallback");
	}
	return items[Math.floor(Math.random() * items.length)]!;
}

export function toPrice(amount: number) {
	// const hasDecimal = amount % 1 !== 0;

	const formatterEnPH = new Intl.NumberFormat("en-PH", {
		style: "currency",
		currency: "PHP",
		// minimumFractionDigits: hasDecimal ? 2 : 0,
		// maximumFractionDigits: 2,
	});

	return formatterEnPH.format(amount);
}
