import { makeAvatar } from './avatar.js';

const BRANDS = [
  'Fabrik', 'Falcon', 'FitPulse', 'Nimbus', 'Orbit', 'Lumen', 'Kestrel', 'Aurora',
  'Vertex', 'Pebble & Co', 'Quanta', 'Solace', 'Tidewater', 'Umbra', 'Willow',
  'Zephyr', 'Halcyon', 'Ember', 'Cobalt', 'Maple Lane',
];

const TYPES = [
  'Wireless Headphones', 'Running Shoes', 'Smart Watch', 'Mechanical Keyboard',
  'Backpack', 'Espresso Machine', 'Desk Lamp', 'Yoga Mat', 'Water Bottle',
  'Bluetooth Speaker', 'Air Purifier', 'Laptop Stand', 'Gaming Mouse',
  'Noise-Cancelling Earbuds', 'Standing Desk', 'Camping Tent', 'Electric Kettle',
  'Portable Charger', 'Fitness Tracker', 'Cast Iron Pan',
];

// 20 x 20 = 400 combinations; keep every other one -> 200 products.
export const products = [];
BRANDS.forEach((brand, b) => {
  TYPES.forEach((type, t) => {
    if ((b + t) % 2 !== 0) return;
    const text = `${brand} ${type}`;
    products.push({
      type: 'product',
      text,
      subtitle: `${brand} · $${29 + ((b * 53 + t * 37) % 300)}`,
      image: makeAvatar(text, (b * 47 + t * 13) % 360),
      popularity: (b * 41 + t * 17) % 100,
    });
  });
});
