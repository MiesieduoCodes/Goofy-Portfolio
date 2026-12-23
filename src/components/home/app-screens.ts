// Draws a simple screen for each app onto a canvas, used as the phone textures.
// These are illustrations of what each app does, not screenshots.
import type { Lang } from "@/lib/i18n";

export const SCREEN_W = 640;
export const SCREEN_H = 1340;

const INK = "#120c08";
const BONE = "#f4efe8";
const DIM = "rgba(244,239,232,0.5)";
const FAINT = "rgba(244,239,232,0.12)";
const TAN = "#c79a72";
const UMBER = "#7a4d32";

type Ctx = CanvasRenderingContext2D;

const font = (c: Ctx, size: number, weight = 700) => (c.font = `${weight} ${size}px Satoshi, Onest, system-ui, sans-serif`);

function text(c: Ctx, s: string, x: number, y: number, size: number, color = BONE, weight = 700, align: CanvasTextAlign = "left") {
  font(c, size, weight);
  c.fillStyle = color;
  c.textAlign = align;
  c.textBaseline = "alphabetic";
  c.fillText(s, x, y);
}

function box(c: Ctx, x: number, y: number, w: number, h: number, r: number, color: string) {
  c.fillStyle = color;
  c.beginPath();
  c.roundRect(x, y, w, h, r);
  c.fill();
}

function dot(c: Ctx, x: number, y: number, r: number, color: string) {
  c.fillStyle = color;
  c.beginPath();
  c.arc(x, y, r, 0, Math.PI * 2);
  c.fill();
}

function base(c: Ctx, color = INK) {
  c.fillStyle = color;
  c.fillRect(0, 0, SCREEN_W, SCREEN_H);
}

function buzz(c: Ctx, ru: boolean) {
  base(c);
  dot(c, 92, 150, 40, TAN);
  text(c, ru ? "А" : "A", 92, 164, 40, INK, 900, "center");
  text(c, ru ? "Ада" : "Ada", 156, 146, 40);
  text(c, ru ? "в сети" : "online", 156, 184, 26, DIM, 400);
  box(c, 0, 226, SCREEN_W, 2, 0, FAINT);

  const lines: [string, boolean][] = ru
    ? [["Репетиция в семь?", false], ["Уже выхожу", true], ["Палочки взял?", false], ["Две пары", true]]
    : [["Rehearsal at seven?", false], ["Leaving now", true], ["Got your sticks?", false], ["Two pairs", true]];
  let y = 420;
  lines.forEach(([s, mine]) => {
    font(c, 36, 400);
    const w = c.measureText(s).width + 68;
    const x = mine ? SCREEN_W - 44 - w : 44;
    c.fillStyle = mine ? BONE : UMBER;
    c.beginPath();
    c.roundRect(x, y, w, 96, mine ? [48, 48, 10, 48] : [48, 48, 48, 10]);
    c.fill();
    text(c, s, x + 34, y + 60, 36, mine ? INK : BONE, 400);
    y += mine ? 160 : 118;
  });

  box(c, 44, 1190, SCREEN_W - 160, 88, 44, FAINT);
  text(c, ru ? "Сообщение" : "Message", 84, 1245, 32, DIM, 400);
  dot(c, SCREEN_W - 82, 1234, 44, BONE);
  c.strokeStyle = INK;
  c.lineWidth = 7;
  c.lineCap = "round";
  c.lineJoin = "round";
  c.beginPath();
  c.moveTo(558, 1254);
  c.lineTo(558, 1214);
  c.moveTo(540, 1231);
  c.lineTo(558, 1213);
  c.lineTo(576, 1231);
  c.stroke();
}

function budge(c: Ctx, ru: boolean) {
  base(c, "#2b1a10");
  text(c, ru ? "Отжимания" : "Push-ups", SCREEN_W / 2, 176, 44, BONE, 700, "center");

  // Camera view with the tracked pose
  box(c, 44, 236, SCREEN_W - 88, 400, 40, INK);
  const joints: [number, number][] = [[166, 420], [226, 448], [348, 486], [448, 524], [528, 560]];
  c.strokeStyle = TAN;
  c.lineWidth = 12;
  c.lineCap = "round";
  c.lineJoin = "round";
  c.beginPath();
  joints.slice(1).forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
  c.moveTo(226, 448);
  c.lineTo(188, 512);
  c.lineTo(232, 566);
  c.stroke();
  dot(c, 166, 420, 34, TAN);
  [...joints.slice(1), [188, 512], [232, 566]].forEach(([x, y]) => dot(c, x, y, 12, BONE));
  box(c, 92, 584, SCREEN_W - 184, 4, 2, FAINT);

  // Rep count
  const cx = SCREEN_W / 2;
  const cy = 880;
  c.lineWidth = 26;
  c.strokeStyle = FAINT;
  c.beginPath();
  c.arc(cx, cy, 158, 0, Math.PI * 2);
  c.stroke();
  c.strokeStyle = BONE;
  c.beginPath();
  c.arc(cx, cy, 158, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * 0.6);
  c.stroke();
  text(c, "12", cx, cy + 52, 150, BONE, 900, "center");

  text(c, ru ? "Ещё 8, и приложения" : "8 more and your apps", cx, 1160, 38, BONE, 400, "center");
  text(c, ru ? "откроются" : "unlock", cx, 1210, 38, BONE, 400, "center");
}

function lyrelo(c: Ctx, ru: boolean) {
  base(c, "#c79a72");
  const line = (s: string, y: number, on: boolean) => text(c, s, 48, y, 62, on ? INK : "rgba(18,12,8,0.38)", 900);
  line("Идёт дождь,", 250, false);
  line("а я стучу", 336, true);
  line("в твоё окно", 422, true);
  line("до утра", 508, false);
  c.fillStyle = INK;
  font(c, 62, 900);
  const before = c.measureText("в твоё ").width;
  const word = c.measureText("окно").width;
  box(c, 48 + before, 438, word, 8, 4, INK);

  // Tapped word
  box(c, 48, 640, SCREEN_W - 96, 280, 40, INK);
  text(c, "окно", 92, 730, 60, BONE, 900);
  text(c, ru ? "window (англ.)" : "window", 92, 792, 40, TAN, 400);
  box(c, 92, 832, 210, 60, 30, BONE);
  text(c, ru ? "Запомнить" : "Save word", 197, 872, 28, INK, 700, "center");

  box(c, 48, 1090, SCREEN_W - 96, 8, 4, "rgba(18,12,8,0.25)");
  box(c, 48, 1090, 236, 8, 4, INK);
  dot(c, 284, 1094, 16, INK);
  dot(c, SCREEN_W / 2, 1208, 62, INK);
  box(c, SCREEN_W / 2 - 22, 1180, 14, 56, 4, BONE);
  box(c, SCREEN_W / 2 + 8, 1180, 14, 56, 4, BONE);
}

function mies(c: Ctx, ru: boolean) {
  const g = c.createLinearGradient(0, 0, SCREEN_W, SCREEN_H);
  g.addColorStop(0, "#0c0806");
  g.addColorStop(0.55, "#3a2417");
  g.addColorStop(1, "#9a6a47");
  c.fillStyle = g;
  c.fillRect(0, 0, SCREEN_W, SCREEN_H);
  text(c, "12:45", 48, 330, 190, BONE, 900);
  text(c, ru ? "Среда, 23 декабря" : "Wednesday, 23 December", 56, 396, 34, "rgba(244,239,232,0.7)", 400);

  // A nearly empty home screen: four glass icons
  c.lineWidth = 7;
  c.lineCap = "round";
  c.lineJoin = "round";
  for (let i = 0; i < 4; i++) {
    const x = 48 + i * 140;
    const y = 1130;
    box(c, x, y, 124, 124, 36, "rgba(244,239,232,0.2)");
    c.strokeStyle = BONE;
    c.beginPath();
    const [cx, cy] = [x + 62, y + 62];
    if (i === 0) {
      // Notes
      c.moveTo(cx - 24, cy - 18); c.lineTo(cx + 24, cy - 18);
      c.moveTo(cx - 24, cy); c.lineTo(cx + 24, cy);
      c.moveTo(cx - 24, cy + 18); c.lineTo(cx + 4, cy + 18);
    } else if (i === 1) {
      // Clock
      c.arc(cx, cy, 28, 0, Math.PI * 2);
      c.moveTo(cx, cy - 14); c.lineTo(cx, cy); c.lineTo(cx + 11, cy + 7);
    } else if (i === 2) {
      // Gallery
      c.roundRect(cx - 28, cy - 24, 56, 48, 10);
      c.moveTo(cx - 24, cy + 16); c.lineTo(cx - 6, cy - 4); c.lineTo(cx + 6, cy + 8); c.lineTo(cx + 13, cy + 1); c.lineTo(cx + 25, cy + 14);
    } else {
      // Scanner
      [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([sx, sy]) => {
        c.moveTo(cx + sx * 26, cy + sy * 12); c.lineTo(cx + sx * 26, cy + sy * 26); c.lineTo(cx + sx * 12, cy + sy * 26);
      });
      c.moveTo(cx - 16, cy); c.lineTo(cx + 16, cy);
    }
    c.stroke();
  }
}

const SCREENS = [buzz, budge, lyrelo, mies];

export function drawScreen(canvas: HTMLCanvasElement, index: number, lang: Lang) {
  canvas.width = SCREEN_W;
  canvas.height = SCREEN_H;
  const c = canvas.getContext("2d");
  if (c) SCREENS[index](c, lang === "ru");
}

// Fills the screen with a real screenshot at a sharper size. What doesn't fit is cut
// from the top, which removes the status bar and its notifications.
export function drawScreenshot(canvas: HTMLCanvasElement, img: HTMLImageElement) {
  canvas.width = SCREEN_W * 1.5;
  canvas.height = SCREEN_H * 1.5;
  const c = canvas.getContext("2d");
  if (!c) return;
  const scale = Math.max(canvas.width / img.naturalWidth, canvas.height / img.naturalHeight);
  const [w, h] = [img.naturalWidth * scale, img.naturalHeight * scale];
  c.imageSmoothingQuality = "high";
  c.drawImage(img, (canvas.width - w) / 2, canvas.height - h, w, h);
}
