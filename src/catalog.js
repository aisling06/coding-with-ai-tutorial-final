// Everything a user can pick: house themes, house shapes, cover colors, cover patterns and gifts.
// The pictures for each id live in src/art.js; tests/catalog.test.js checks every id has one.

export const THEMES = [
  { id: 'pine', name: 'Pine', bg: '#24402f', bg2: '#1a3024', roof: '#8e2f2a', wall: '#efe3c8',
    cellA: '#f5ecd9', cellB: '#b9c9a7', cellC: '#c4544a', accent: '#d9a441' },
  { id: 'sage', name: 'Sage', bg: '#7f977b', bg2: '#6a8366', roof: '#3c5a45', wall: '#f4ecdb',
    cellA: '#fbf5e8', cellB: '#dfe6d0', cellC: '#a8bb98', accent: '#b8322f' },
  { id: 'berry', name: 'Berry', bg: '#5a2028', bg2: '#45171e', roof: '#2f4a38', wall: '#f2e2cf',
    cellA: '#f7ead9', cellB: '#e3b7ac', cellC: '#9c3a3a', accent: '#d9a441' },
  { id: 'cocoa', name: 'Cocoa', bg: '#4a3426', bg2: '#38271c', roof: '#7a2e26', wall: '#f1e4cc',
    cellA: '#f6ecd8', cellB: '#d8c19c', cellC: '#2f5240', accent: '#d9a441' },
];

// The shape of the house. Only the roof and wall texture change; the 25 slots stay the same.
// `title` is used in the heading: "Mia's Castle".
export const SHAPES = [
  { id: 'cottage', name: 'Cottage', title: 'Cottage' },
  { id: 'castle', name: 'Castle', title: 'Castle' },
  { id: 'gingerbread', name: 'Gingerbread', title: 'Gingerbread House' },
  { id: 'cabin', name: 'Log Cabin', title: 'Cabin' },
];

// `line` is the color of the drawing on top of the cover.
export const COVER_COLORS = [
  { id: 'cream', name: 'Cream', fill: '#f5ecd9', line: '#5b4a3a' },
  { id: 'green', name: 'Pine', fill: '#2f5240', line: '#f5ecd9' },
  { id: 'red', name: 'Berry', fill: '#a8302c', line: '#f5ecd9' },
  { id: 'mustard', name: 'Mustard', fill: '#d9a441', line: '#4a3426' },
];

// Each pattern comes in two styles: hand-drawn line art, or a colored illustration.
export const COVER_STYLES = [
  { id: 'line', name: 'Line art' },
  { id: 'color', name: 'Color' },
];

export const MOTIFS = [
  { id: 'holly', name: 'Holly' },
  { id: 'star', name: 'Star' },
  { id: 'snowflake', name: 'Snowflake' },
  { id: 'bow', name: 'Bow' },
  { id: 'tree', name: 'Little Tree' },
  { id: 'mitten', name: 'Mitten' },
  { id: 'candle', name: 'Candle' },
  { id: 'bird', name: 'Robin' },
  { id: 'bell', name: 'Bell' },
];

export const GIFTS = [
  { id: 'candle', name: 'Scented Candle' },
  { id: 'socks', name: 'Wool Socks' },
  { id: 'record', name: 'Record Player' },
  { id: 'snowglobe', name: 'Snow Globe' },
  { id: 'blanket', name: 'Plaid Blanket' },
  { id: 'cocoa', name: 'Hot Cocoa' },
  { id: 'camera', name: 'Instant Camera' },
  { id: 'sweater', name: 'Holiday Sweater' },
  { id: 'beanie', name: 'Beanie' },
  { id: 'wallet', name: 'Little Wallet' },
  { id: 'radio', name: 'Vintage Radio' },
  { id: 'perfume', name: 'Perfume' },
  { id: 'bear', name: 'Teddy Bear' },
  { id: 'champagne', name: 'Champagne' },
  { id: 'boots', name: 'Snow Boots' },
  { id: 'scarf', name: 'Red Scarf' },
  { id: 'headphones', name: 'Headphones' },
  { id: 'chocolate', name: 'Chocolates' },
  { id: 'book', name: 'A Good Book' },
  { id: 'flowers', name: 'Flowers' },
];

export const DEFAULT_THEME = 'pine';
export const DEFAULT_SHAPE = 'cottage';

export function findById(list, id) {
  return list.find((item) => item.id === id) ?? null;
}
