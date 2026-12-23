import type { Project } from "@/lib/project-utils";

export interface OwnApp extends Project {
  image: string;
  /** Where the app stands today; translated through t() */
  status: string;
}

// My own apps, always on the site. Adding a project with the same title in the
// admin panel replaces the entry here on the Work and Mobile pages.
export const OWN_APPS: OwnApp[] = [
  {
    id: "own-buzz",
    title: "Buzz",
    status: "Getting ready to launch",
    description:
      "A privacy-first chat app for phone and desktop. I designed and built it myself, including Windows notifications you can reply to directly.",
    descriptionRu:
      "Мессенджер для телефона и компьютера, в котором на первом месте приватность. Я сам разработал дизайн и само приложение, включая уведомления Windows с быстрым ответом.",
    tags: ["React Native", "Expo", "Electron"],
    category: "mobile",
    image: "/apps/buzz.jpg",
  },
  {
    id: "own-budge",
    title: "Budge",
    status: "On its way to Google Play",
    description: "Blocks the apps that distract you until you do a workout, and uses the camera to check you really did it.",
    descriptionRu: "Блокирует отвлекающие приложения, пока вы не сделаете тренировку, и проверяет её через камеру.",
    tags: ["React Native", "Expo"],
    category: "mobile",
    image: "/apps/budge.jpg",
  },
  {
    id: "own-lyrelo",
    title: "Lyrelo",
    status: "In daily use on Android and Windows",
    description:
      "A music app that teaches languages through song lyrics. The phone and PC versions stay connected, so each shows what's playing on the other. Based on the open-source project BitChord (GPLv3).",
    descriptionRu:
      "Музыкальное приложение, которое помогает учить языки по текстам песен. Версии для телефона и ПК связаны: каждая показывает, что играет на другом устройстве. Основано на открытом проекте BitChord (GPLv3).",
    tags: ["Kotlin", "Android", "Windows"],
    category: "mobile",
    image: "/apps/lyrelo.jpg",
    link: "https://github.com/MiesieduoCodes/Lyrelo",
  },
  {
    id: "own-mies",
    title: "Mies",
    status: "Running on my own phone",
    description:
      "My own set of everyday Android apps, including a launcher, notes, clock, gallery, file manager and a scanner that reads Russian and Kazakh text.",
    descriptionRu:
      "Мой набор повседневных приложений для Android: лаунчер, заметки, часы, галерея, файловый менеджер и сканер, распознающий русский и казахский текст.",
    tags: ["Android"],
    category: "mobile",
    image: "/apps/mies.jpg",
  },
];

const key = (title: string) => title.trim().toLowerCase();

export const isOwnApp = (p: Pick<Project, "title">) => OWN_APPS.some((a) => key(a.title) === key(p.title));

// Own apps first, except those the admin panel already has
export const withOwnApps = (projects: Project[]): Project[] => {
  const known = new Set(projects.map((p) => key(p.title)));
  return [...OWN_APPS.filter((a) => !known.has(key(a.title))), ...projects];
};
