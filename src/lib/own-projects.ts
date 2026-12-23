import type { Category, Project } from "@/lib/project-utils";

// My own apps and games, always on the site. Adding a project with the same title
// in the admin panel replaces the entry here on the Work, Mobile and Games pages.
export const OWN_PROJECTS: Project[] = [
  {
    id: "own-buzz",
    title: "Buzz",
    category: "mobile",
    image: "/apps/buzz.jpg",
    tags: ["React Native", "Expo", "Electron"],
    description:
      "A privacy-first chat app for phone and desktop. I designed and built it myself, including Windows notifications you can reply to directly. Core chat works; the interface is being polished before launch.",
    descriptionRu:
      "Мессенджер для телефона и компьютера, в котором на первом месте приватность. Я сам разработал дизайн и само приложение, включая уведомления Windows с быстрым ответом. Основные функции чата работают, перед запуском дорабатываю интерфейс.",
  },
  {
    id: "own-budge",
    title: "Budge",
    category: "mobile",
    image: "/apps/budge.jpg",
    tags: ["React Native", "Expo", "Kotlin"],
    description:
      "Pick the apps that eat your time, and Budge blocks them until the camera sees you finish a workout. I built it to keep myself honest; now it's on its way to Google Play.",
    descriptionRu:
      "Выберите приложения, которые отнимают время, и Budge заблокирует их, пока камера не увидит, что вы закончили тренировку. Я сделал его, чтобы не обманывать самого себя, а теперь готовлю к выходу в Google Play.",
  },
  {
    id: "own-lyrelo",
    title: "Lyrelo",
    category: "mobile",
    image: "/apps/lyrelo.jpg",
    tags: ["Kotlin", "Compose Multiplatform", "Android", "Windows"],
    link: "https://github.com/MiesieduoCodes/Lyrelo",
    description:
      "A music app for Android and Windows that teaches you languages. Synced lyrics translate line by line, and Learn mode slows a song down, shifts its pitch and loops the line you're stuck on.\n\nBuilt on the open-source BitChord player (GPL-3.0).",
    descriptionRu:
      "Музыкальное приложение для Android и Windows, которое помогает учить языки. Синхронный текст переводится построчно, а режим обучения замедляет песню, меняет тональность и повторяет строку, которая не даётся.\n\nОсновано на открытом плеере BitChord (GPL-3.0).",
    highlights: ["Speed, pitch and line looping", "Phone and PC stay connected", "An AI DJ that works offline", "Daily streaks"],
    highlightsRu: ["Скорость, тональность и повтор строки", "Телефон и ПК связаны", "ИИ-диджей без интернета", "Ежедневные серии"],
  },
  {
    id: "own-mies",
    title: "Mies",
    category: "mobile",
    image: "/apps/mies.jpg",
    tags: ["Kotlin", "Jetpack Compose", "Android"],
    description:
      "I replaced the apps on my phone with my own. Mies is a suite of Android apps that share one look: a launcher with voice commands, notes, clock, calendar, messages, recorder, gallery, files and more.",
    descriptionRu:
      "Я заменил приложения на своём телефоне собственными. Mies — это набор приложений для Android в едином стиле: лаунчер с голосовыми командами, заметки, часы, календарь, сообщения, диктофон, галерея, файлы и другие.",
    highlights: ["15 apps, one design", "Launcher with voice commands", "Scanner that reads Russian and Kazakh", "Lyrelo as the alarm sound"],
    highlightsRu: ["15 приложений в одном стиле", "Лаунчер с голосовыми командами", "Сканер, распознающий русский и казахский", "Lyrelo вместо звука будильника"],
  },
  {
    id: "own-mies-hub",
    title: "Mies Hub",
    category: "mobile",
    image: "/apps/mies-hub.jpg",
    tags: ["Tauri", "Rust", "React", "Expo"],
    link: "https://github.com/MiesieduoCodes/mies-hub",
    description:
      "My laptops and phone, as one machine. See every device's storage, send files between any two of them and clear out duplicates. They pair with a code, with no cloud in between.",
    descriptionRu:
      "Мои ноутбуки и телефон как одно устройство. Видно хранилище каждого, можно пересылать файлы между любыми двумя и удалять дубликаты. Связь по коду, без облака.",
    highlights: ["Browse any device's files", "Duplicate finder", "Phone notifications on the PC"],
    highlightsRu: ["Файлы любого устройства", "Поиск дубликатов", "Уведомления телефона на ПК"],
  },
  {
    id: "own-orblume",
    title: "Orblume",
    category: "games",
    image: "/apps/orblume.jpg",
    tags: ["Unity 6", "C#", "Unity Relay"],
    link: "https://kanqistudio.itch.io/orblume",
    description:
      "A 3D action game on tiny planets, made for Kanqi Studios. You play a gecko collecting Dew Pearls while Thornlings shoot back. I built the Unity version end to end: gameplay, menus, multiplayer and the backend hookup.",
    descriptionRu:
      "3D-экшен на крошечных планетах, созданный для Kanqi Studios. Вы играете за геккона, который собирает жемчужины росы, пока колючки отстреливаются. Я сделал версию на Unity целиком: игровой процесс, меню, сетевую игру и связь с сервером.",
    highlights: ["Online duels and co-op", "Five biomes", "Online leaderboards"],
    highlightsRu: ["Дуэли и совместная игра онлайн", "Пять биомов", "Онлайн-таблицы лидеров"],
  },
  {
    id: "own-kawaii-survivor",
    title: "Kawaii Survivor",
    category: "games",
    image: "/apps/kawaii-survivor.jpg",
    tags: ["Unity", "C#", "Android"],
    description:
      "A cute but brutal 2D roguelike for phones: waves of enemies, upgrades between rounds, and controls built for touch. Made with Kanqi Studios.",
    descriptionRu:
      "Милый, но беспощадный 2D-рогалик для телефона: волны врагов, улучшения между раундами и сенсорное управление. Сделан с Kanqi Studios.",
  },
];

export interface StageApp {
  id: string;
  title: string;
  /** Short text for the home page; translated through t() */
  text: string;
  status: string;
  image: string;
  /**
   * A real screenshot, e.g. "/apps/screens/buzz.jpg" (put the file in public/apps/screens).
   * Portrait, straight from the phone. Without one, a drawn screen is used.
   */
  screenshot?: string;
}

// The phones on the home page, in order
export const STAGE_APPS: StageApp[] = [
  {
    id: "buzz",
    title: "Buzz",
    text: "A privacy-first chat app for phone and desktop, with Windows notifications you can reply to directly.",
    status: "Getting ready to launch",
    screenshot: "/apps/screens/buzz.jpg",
    image: "/apps/buzz.jpg",
  },
  {
    id: "budge",
    title: "Budge",
    text: "Your distracting apps stay locked until the camera sees you finish a workout.",
    status: "On its way to Google Play",
    screenshot: "/apps/screens/budge.jpg",
    image: "/apps/budge.jpg",
  },
  {
    id: "lyrelo",
    title: "Lyrelo",
    text: "A music app that teaches you languages through song lyrics. Based on the open-source player BitChord.",
    status: "In daily use on Android and Windows",
    screenshot: "/apps/screens/lyrelo.jpg",
    image: "/apps/lyrelo.jpg",
  },
  {
    id: "mies",
    title: "Mies",
    text: "I replaced the apps on my phone with my own: launcher, notes, clock, gallery, files and more.",
    status: "Running on my own phone",
    screenshot: "/apps/screens/mies.jpg",
    image: "/apps/mies.jpg",
  },
];

const key = (title: string) => title.trim().toLowerCase();

export const isOwnProject = (p: Pick<Project, "title">) => OWN_PROJECTS.some((a) => key(a.title) === key(p.title));

// Own projects first, except those the admin panel already has
export const withOwnProjects = (projects: Project[], category?: Category): Project[] => {
  const known = new Set(projects.map((p) => key(p.title)));
  return [...OWN_PROJECTS.filter((a) => (!category || a.category === category) && !known.has(key(a.title))), ...projects];
};
