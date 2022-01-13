export const capitalizeFirstLetter = ([first, ...rest], locale = 'en') =>
	first.toLocaleUpperCase(locale) + rest.join('');
