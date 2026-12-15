import { people } from './people.js';
import { locations } from './locations.js';
import { products } from './products.js';
import { searches } from './searches.js';

// Every entry gets a stable, unique id (the article's contract requires one).
const withIds = (prefix, list) =>
  list.map((entry, i) => ({ id: `${prefix}-${i + 1}`, ...entry }));

export const catalog = [
  ...withIds('person', people),
  ...withIds('place', locations),
  ...withIds('product', products),
  ...withIds('search', searches),
];
