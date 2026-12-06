// Everything a user can pick: house themes, cover colors, cover patterns and gifts.
// The pictures for each id live in src/art.js; tests/catalog.test.js checks every id has one.

export const THEMES = [
  { id: 'pine', name: '松针绿', bg: '#24402f', bg2: '#1a3024', roof: '#8e2f2a', wall: '#efe3c8',
    cellA: '#f5ecd9', cellB: '#b9c9a7', cellC: '#c4544a', accent: '#d9a441' },
  { id: 'sage', name: '鼠尾草', bg: '#7f977b', bg2: '#6a8366', roof: '#3c5a45', wall: '#f4ecdb',
    cellA: '#fbf5e8', cellB: '#dfe6d0', cellC: '#a8bb98', accent: '#b8322f' },
  { id: 'berry', name: '莓果红', bg: '#5a2028', bg2: '#45171e', roof: '#2f4a38', wall: '#f2e2cf',
    cellA: '#f7ead9', cellB: '#e3b7ac', cellC: '#9c3a3a', accent: '#d9a441' },
  { id: 'cocoa', name: '热可可', bg: '#4a3426', bg2: '#38271c', roof: '#7a2e26', wall: '#f1e4cc',
    cellA: '#f6ecd8', cellB: '#d8c19c', cellC: '#2f5240', accent: '#d9a441' },
];

// `line` is the color of the drawing on top of the cover.
export const COVER_COLORS = [
  { id: 'cream', name: '奶油', fill: '#f5ecd9', line: '#5b4a3a' },
  { id: 'green', name: '松绿', fill: '#2f5240', line: '#f5ecd9' },
  { id: 'red', name: '莓红', fill: '#a8302c', line: '#f5ecd9' },
  { id: 'mustard', name: '芥黄', fill: '#d9a441', line: '#4a3426' },
];

// Each pattern comes in two styles: hand-drawn line art, or a colored illustration.
export const COVER_STYLES = [
  { id: 'line', name: '手绘线稿' },
  { id: 'color', name: '彩色插画' },
];

export const MOTIFS = [
  { id: 'holly', name: '冬青' },
  { id: 'star', name: '星星' },
  { id: 'snowflake', name: '雪花' },
  { id: 'bow', name: '蝴蝶结' },
  { id: 'tree', name: '小松树' },
  { id: 'mitten', name: '毛线手套' },
  { id: 'candle', name: '小蜡烛' },
  { id: 'bird', name: '小鸟' },
  { id: 'bell', name: '铃铛' },
];

export const GIFTS = [
  { id: 'candle', name: '香薰蜡烛' },
  { id: 'socks', name: '毛线袜' },
  { id: 'record', name: '黑胶唱片机' },
  { id: 'snowglobe', name: '雪景球' },
  { id: 'blanket', name: '格子毛毯' },
  { id: 'cocoa', name: '热可可' },
  { id: 'camera', name: '拍立得' },
  { id: 'sweater', name: '圣诞毛衣' },
  { id: 'beanie', name: '毛线帽' },
  { id: 'wallet', name: '小钱包' },
  { id: 'radio', name: '复古收音机' },
  { id: 'perfume', name: '香水' },
  { id: 'bear', name: '小熊玩偶' },
  { id: 'champagne', name: '香槟' },
  { id: 'boots', name: '雪地靴' },
  { id: 'scarf', name: '红围巾' },
  { id: 'headphones', name: '头戴耳机' },
  { id: 'chocolate', name: '巧克力礼盒' },
  { id: 'book', name: '一本书' },
  { id: 'flowers', name: '一束花' },
];

export const DEFAULT_THEME = 'pine';

export function findById(list, id) {
  return list.find((item) => item.id === id) ?? null;
}
