// Everything a user can pick: house themes, house shapes, cover colors, cover patterns and gifts.
// Pictures live in src/art.js (gifts, roofs) and src/cards.js (door covers);
// tests/catalog.test.js checks every id has one.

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

// Cover colors set the card's frame and little sprinkles. The cards themselves are cream paper.
export const COVER_COLORS = [
  { id: 'red', name: 'Berry', fill: '#b8322f' },
  { id: 'green', name: 'Pine', fill: '#5d7a45' },
  { id: 'blue', name: 'Frost', fill: '#7f9bb3' },
  { id: 'gold', name: 'Gold', fill: '#c9973b' },
];

// Each card scene comes in two painting styles (see src/cards.js).
export const COVER_STYLES = [
  { id: 'color', name: 'Watercolor' },
  { id: 'line', name: 'Ink & wash' },
];

// The card scenes behind each door. Pictures live in src/cards.js.
export const MOTIFS = [
  { id: 'wreath', name: 'Candle Wreath' },
  { id: 'goose', name: 'Christmas Goose' },
  { id: 'tree', name: 'Little Pine' },
  { id: 'nutcracker', name: 'Nutcracker' },
  { id: 'ballerina', name: 'Sugar Plum' },
  { id: 'cat', name: 'Napping Cat' },
  { id: 'robin', name: 'Winter Robin' },
  { id: 'cocoa', name: 'Cocoa & Ginger' },
  { id: 'sled', name: 'Gift Sled' },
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
