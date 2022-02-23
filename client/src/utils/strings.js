import { v4 as uuidv4 } from 'uuid';

export const capitalizeFirstLetter = ([first, ...rest], locale = 'en') =>
  first.toLocaleUpperCase(locale) + rest.join('');

export const getNewId = (prefix) => `${prefix}-${uuidv4()}`;
