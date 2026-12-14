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

// Gifts are grouped by the friend's "vibe" so it's easier to pick something that fits them.
// Each vibe has 8 gifts (two full shelf rows). Old gift ids never change, so gifts already hidden still show.
export const GIFT_VIBES = [
  { id: 'cozy', name: 'Soft & Cozy', blurb: 'For the gentle homebody who loves blankets and candlelight' },
  { id: 'cute', name: 'Sweet & Cute', blurb: 'For the one who collects plushies and little charms' },
  { id: 'commuter', name: 'On the Go', blurb: 'For the busy one with a train to catch and a coffee in hand' },
  { id: 'artsy', name: 'Dreamy & Artsy', blurb: 'For the daydreamer who sketches, reads and plays records' },
  { id: 'luxe', name: 'Little Luxuries', blurb: 'For the elegant one who deserves a treat' },
  { id: 'outdoorsy', name: 'Snow Adventurer', blurb: 'For the one who can\'t wait to get outside in the snow' },
];

export const GIFTS = [
  // Soft & Cozy
  { id: 'candle', name: 'Scented Candle', vibe: 'cozy' },
  { id: 'socks', name: 'Wool Socks', vibe: 'cozy' },
  { id: 'blanket', name: 'Plaid Blanket', vibe: 'cozy' },
  { id: 'cocoa', name: 'Hot Cocoa', vibe: 'cozy' },
  { id: 'beanie', name: 'Knit Beanie', vibe: 'cozy' },
  { id: 'scarf', name: 'Red Scarf', vibe: 'cozy' },
  { id: 'teaset', name: 'Teapot & Tea', vibe: 'cozy' },
  { id: 'slippers', name: 'Fluffy Slippers', vibe: 'cozy' },
  // Sweet & Cute
  { id: 'bear', name: 'Teddy Bear', vibe: 'cute' },
  { id: 'bunny', name: 'Bunny Plush', vibe: 'cute' },
  { id: 'snowglobe', name: 'Snow Globe', vibe: 'cute' },
  { id: 'catmug', name: 'Kitty Mug', vibe: 'cute' },
  { id: 'bow', name: 'Hair Bows', vibe: 'cute' },
  { id: 'charm', name: 'Bag Charm', vibe: 'cute' },
  { id: 'stickers', name: 'Sticker Sheet', vibe: 'cute' },
  { id: 'macarons', name: 'Macarons', vibe: 'cute' },
  // On the Go
  { id: 'wallet', name: 'Little Wallet', vibe: 'commuter' },
  { id: 'briefcase', name: 'Leather Bag', vibe: 'commuter' },
  { id: 'thermos', name: 'Travel Mug', vibe: 'commuter' },
  { id: 'headphones', name: 'Headphones', vibe: 'commuter' },
  { id: 'planner', name: 'Planner', vibe: 'commuter' },
  { id: 'umbrella', name: 'Umbrella', vibe: 'commuter' },
  { id: 'watch', name: 'Wristwatch', vibe: 'commuter' },
  { id: 'powerbank', name: 'Power Bank', vibe: 'commuter' },
  // Dreamy & Artsy
  { id: 'record', name: 'Record Player', vibe: 'artsy' },
  { id: 'camera', name: 'Instant Camera', vibe: 'artsy' },
  { id: 'book', name: 'A Good Book', vibe: 'artsy' },
  { id: 'radio', name: 'Vintage Radio', vibe: 'artsy' },
  { id: 'sketchbook', name: 'Sketchbook', vibe: 'artsy' },
  { id: 'paints', name: 'Watercolor Set', vibe: 'artsy' },
  { id: 'pen', name: 'Fountain Pen', vibe: 'artsy' },
  { id: 'puzzle', name: 'Jigsaw Puzzle', vibe: 'artsy' },
  // Little Luxuries
  { id: 'perfume', name: 'Perfume', vibe: 'luxe' },
  { id: 'champagne', name: 'Champagne', vibe: 'luxe' },
  { id: 'flowers', name: 'Flowers', vibe: 'luxe' },
  { id: 'chocolate', name: 'Chocolates', vibe: 'luxe' },
  { id: 'earrings', name: 'Pearl Earrings', vibe: 'luxe' },
  { id: 'lipstick', name: 'Lipstick', vibe: 'luxe' },
  { id: 'ring', name: 'Ring Box', vibe: 'luxe' },
  { id: 'handcream', name: 'Hand Cream', vibe: 'luxe' },
  // Snow Adventurer
  { id: 'boots', name: 'Snow Boots', vibe: 'outdoorsy' },
  { id: 'sweater', name: 'Holiday Sweater', vibe: 'outdoorsy' },
  { id: 'mittens', name: 'Mittens', vibe: 'outdoorsy' },
  { id: 'skates', name: 'Ice Skates', vibe: 'outdoorsy' },
  { id: 'skis', name: 'Skis', vibe: 'outdoorsy' },
  { id: 'lantern', name: 'Camp Lantern', vibe: 'outdoorsy' },
  { id: 'compass', name: 'Compass', vibe: 'outdoorsy' },
  { id: 'backpack', name: 'Backpack', vibe: 'outdoorsy' },
];

// The gifts on one vibe's shelf.
export function giftsForVibe(vibeId) {
  return GIFTS.filter((g) => g.vibe === vibeId);
}

export const DEFAULT_THEME = 'pine';
export const DEFAULT_SHAPE = 'cottage';

export function findById(list, id) {
  return list.find((item) => item.id === id) ?? null;
}
