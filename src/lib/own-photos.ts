// Photos that ship with the site. Files are in public/photos (full size) and
// public/photos/thumbs (grid). Location data has been stripped from all of them.
export interface OwnPhoto {
  slug: string;
  title: string;
  titleRu: string;
  category: "nature" | "landscape" | "street" | "abstract";
  width: number;
  height: number;
}

const PHOTOS: OwnPhoto[] = [
  { slug: "seedling", title: "Seedling", titleRu: "Росток", category: "nature", width: 780, height: 957 },
  { slug: "rooftops-at-sunset", title: "Rooftops at sunset", titleRu: "Крыши на закате", category: "landscape", width: 759, height: 1543 },
  { slug: "flame-tree", title: "Flame tree", titleRu: "Огненное дерево", category: "nature", width: 853, height: 1800 },
  { slug: "butterfly-on-the-road", title: "Butterfly on the road", titleRu: "Бабочка на дороге", category: "nature", width: 759, height: 1602 },
  { slug: "sunset-on-a-car-roof", title: "Sunset on a car roof", titleRu: "Закат на крыше машины", category: "street", width: 1800, height: 1355 },
  { slug: "rain", title: "Rain", titleRu: "Дождь", category: "landscape", width: 751, height: 1669 },
  { slug: "broken-glass", title: "Broken glass", titleRu: "Битое стекло", category: "abstract", width: 780, height: 957 },
  { slug: "small-plant-big-sun", title: "Small plant, big sun", titleRu: "Маленький росток, большое солнце", category: "nature", width: 780, height: 957 },
  { slug: "evening-road", title: "Evening road", titleRu: "Вечерняя дорога", category: "street", width: 751, height: 1669 },
  { slug: "leaves-after-rain", title: "Leaves after rain", titleRu: "Листья после дождя", category: "nature", width: 759, height: 1602 },
  { slug: "gold-sky", title: "Gold sky", titleRu: "Золотое небо", category: "landscape", width: 759, height: 1602 },
  { slug: "fallen-flower", title: "Fallen flower", titleRu: "Упавший цветок", category: "nature", width: 780, height: 957 },
  { slug: "roof-frame", title: "Roof frame", titleRu: "Каркас крыши", category: "abstract", width: 751, height: 1669 },
  { slug: "dusk", title: "Dusk", titleRu: "Сумерки", category: "landscape", width: 759, height: 1602 },
  { slug: "flower-with-a-visitor", title: "Flower with a visitor", titleRu: "Цветок и гость", category: "nature", width: 759, height: 1602 },
  { slug: "table-tennis", title: "Table tennis", titleRu: "Настольный теннис", category: "street", width: 1350, height: 1800 },
  { slug: "grass-at-sunset", title: "Grass at sunset", titleRu: "Трава на закате", category: "nature", width: 780, height: 957 },
  { slug: "empty-bridge", title: "Empty bridge", titleRu: "Пустой мост", category: "street", width: 734, height: 1632 },
  { slug: "blue", title: "Blue", titleRu: "Синева", category: "landscape", width: 670, height: 1414 },
  { slug: "yellow-leaves", title: "Yellow leaves", titleRu: "Жёлтые листья", category: "nature", width: 468, height: 1040 },
  { slug: "garden-light", title: "Garden light", titleRu: "Садовый фонарь", category: "abstract", width: 1350, height: 1800 },
  { slug: "last-light", title: "Last light", titleRu: "Последний свет", category: "street", width: 780, height: 1040 },
  { slug: "tall-grass", title: "Tall grass", titleRu: "Высокая трава", category: "nature", width: 751, height: 1586 },
  { slug: "dark-clouds", title: "Dark clouds", titleRu: "Тёмные тучи", category: "landscape", width: 780, height: 957 },
  { slug: "tree-lined-road", title: "Tree-lined road", titleRu: "Дорога под деревьями", category: "street", width: 1350, height: 1800 },
  { slug: "halo", title: "Halo", titleRu: "Гало", category: "landscape", width: 734, height: 1632 },
  { slug: "branches", title: "Branches", titleRu: "Ветви", category: "nature", width: 1800, height: 1350 },
  { slug: "plant-nursery", title: "Plant nursery", titleRu: "Питомник растений", category: "nature", width: 910, height: 1800 },
];

export const OWN_PHOTOS = PHOTOS.map((p) => ({
  ...p,
  id: `own-${p.slug}`,
  image: `/photos/${p.slug}.jpg`,
  thumb: `/photos/thumbs/${p.slug}.jpg`,
}));
