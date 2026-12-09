// 「如果你活在古代」系列共用場景（古風：暗赭底、剪影、一處暖光）。每個場景回傳 layers() 用的 [{ svg, depth }]。
import { SC } from "./scenes_base.js";

const V = (inner, defs = "") => `<svg viewBox="0 0 1920 1080" xmlns="http://www.w3.org/2000/svg"><defs>${defs}</defs>${inner}</svg>`;
let _n = 0;
const id = (p) => `${p}${++_n}`;
function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const grad = (g, a, b) => `<linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const glow = (g, c, o) => `<radialGradient id="${g}"><stop offset="0" stop-color="${c}" stop-opacity="${o}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
const wall = (top = "#1c120d", bot = "#2a1a12") => { const g = id("w"); return V(`<rect width="1920" height="1080" fill="url(#${g})"/>`, grad(g, top, bot)); };
const person = (x, y, s, c = "#0c0705") => `<g fill="${c}"><circle cx="${x}" cy="${y - 108 * s}" r="${13 * s}"/><circle cx="${x}" cy="${y - 122 * s}" r="${5 * s}"/><path d="M${x - 14 * s} ${y - 94 * s} L${x + 14 * s} ${y - 94 * s} L${x + 27 * s} ${y} L${x - 27 * s} ${y} Z"/></g>`;
const lamp = (x, y, r = 360, o = 0.5) => { const g = id("l"); return [glow(g, "#f2c27e", o), `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#${g})"/><rect x="${x - 14}" y="${y + 40}" width="28" height="50" rx="5" fill="#5a3a24"/><path d="M${x} ${y - 10} Q${x + 11} ${y + 16} ${x} ${y + 42} Q${x - 11} ${y + 16} ${x} ${y - 10} Z" fill="#ffd28a"/>`]; };
const steam = (x0, y0, n, seed) => { const R = rng(seed); return [...Array(n)].map(() => { const x = x0 + (R() - 0.5) * 300, y = y0 - R() * 260; return `<path d="M${x} ${y} q${20 + R() * 20} -40 0 -80 q-20 -40 0 -80" fill="none" stroke="#e8d8c0" stroke-width="${4 + R() * 6}" opacity="${0.12 + R() * 0.15}" stroke-linecap="round"/>`; }).join(""); };

export const SCENES = {
  ...SC,
  // 書房：月窗、案上一燈、伏案剪影
  study() {
    const [ld, lg] = lamp(760, 650);
    const win = `<rect x="1180" y="150" width="440" height="420" fill="#0d1420"/><circle cx="1470" cy="290" r="54" fill="#e8eef8" opacity="0.9"/>${[...Array(5)].map((_, i) => `<rect x="${1180 + i * 110}" y="150" width="8" height="420" fill="#2a1a12"/>`).join("")}${[...Array(4)].map((_, i) => `<rect x="1180" y="${150 + i * 140}" width="440" height="8" fill="#2a1a12"/>`).join("")}`;
    return [{ svg: wall(), depth: 0.1 }, { svg: V(win), depth: 0.2 },
      { svg: V(lg + `<rect x="300" y="760" width="1000" height="40" fill="#3a2418"/><rect x="340" y="800" width="30" height="200" fill="#24150f"/><rect x="1230" y="800" width="30" height="200" fill="#24150f"/><rect x="860" y="742" width="300" height="20" fill="#d9c49a"/>`, ld), depth: 0.5 },
      { svg: V(`<g fill="#0c0705"><circle cx="1010" cy="560" r="48"/><circle cx="1010" cy="505" r="20"/><path d="M900 1000 Q890 700 960 615 L1060 615 Q1130 700 1120 1000 Z"/></g>`), depth: 1.0 }];
  },
  // 澡堂：木桶、熱氣、背影
  bath() {
    const [ld, lg] = lamp(1500, 420, 420, 0.45);
    const tub = `<ellipse cx="900" cy="760" rx="330" ry="70" fill="#3a2418"/><path d="M570 760 L610 980 Q900 1040 1190 980 L1230 760 Z" fill="#4a2c1c"/>${[0, 1, 2].map((i) => `<rect x="575" y="${800 + i * 60}" width="650" height="10" fill="#2a1810" opacity="0.8"/>`).join("")}<ellipse cx="900" cy="760" rx="300" ry="55" fill="#7a5a40" opacity="0.6"/>`;
    const man = `<g fill="#0c0705"><circle cx="900" cy="610" r="46"/><circle cx="900" cy="555" r="18"/><path d="M800 760 Q805 680 850 655 L950 655 Q995 680 1000 760 Z"/></g>`;
    return [{ svg: wall("#1a100b", "#2c1b12"), depth: 0.1 }, { svg: V(lg + `<rect x="0" y="900" width="1920" height="180" fill="#160d09"/>`, ld), depth: 0.3 },
      { svg: V(tub + man + steam(900, 640, 14, 3)), depth: 0.8 }];
  },
  // 官署：卷宗堆、案、跪坐的官員
  office() {
    const [ld, lg] = lamp(1350, 560, 380, 0.45);
    const scrolls = [...Array(9)].map((_, i) => `<rect x="${380 + (i % 3) * 70}" y="${610 - Math.floor(i / 3) * 46}" width="60" height="40" rx="18" fill="${i % 2 ? "#c9a26a" : "#b08850"}"/>`).join("");
    const desk = `<rect x="300" y="730" width="1300" height="36" fill="#3a2418"/><rect x="330" y="766" width="26" height="180" fill="#24150f"/><rect x="1544" y="766" width="26" height="180" fill="#24150f"/>`;
    const man = `<g fill="#0c0705"><circle cx="960" cy="560" r="44"/><circle cx="960" cy="506" r="18"/><path d="M860 730 Q870 640 910 610 L1010 610 Q1050 640 1060 730 Z"/></g>`;
    return [{ svg: wall(), depth: 0.1 }, { svg: V(lg + `<rect x="160" y="0" width="60" height="1080" fill="#5a1c12"/><rect x="1700" y="0" width="60" height="1080" fill="#5a1c12"/>`, ld), depth: 0.4 },
      { svg: V(desk + scrolls + man), depth: 0.9 }];
  },
  // 茅廁：竹籬、小屋、一束竹片（只畫剪影，不畫不雅）
  privy() {
    const moon = id("m");
    const hut = `<path d="M780 520 L960 430 L1140 520 Z" fill="#1a100b"/><rect x="810" y="520" width="300" height="340" fill="#24150f"/><rect x="920" y="600" width="80" height="260" fill="#0c0705"/>`;
    const fence = [...Array(26)].map((_, i) => `<rect x="${i * 76}" y="${780 + (i % 3) * 6}" width="22" height="300" rx="8" fill="#2e3a1c"/>`).join("");
    const sticks = `<g transform="translate(1330 700) rotate(-8)">${[...Array(7)].map((_, i) => `<rect x="${i * 16}" y="0" width="10" height="150" rx="4" fill="#c9b27a"/>`).join("")}<rect x="-6" y="60" width="124" height="14" fill="#7a2418"/></g>`;
    return [{ svg: V(`<rect width="1920" height="1080" fill="#101622"/><circle cx="420" cy="250" r="60" fill="#e8eef8" opacity="0.85"/><circle cx="420" cy="250" r="240" fill="url(#${moon})"/>`, glow(moon, "#e8eef8", 0.3)), depth: 0.1 },
      { svg: V(hut), depth: 0.5 }, { svg: V(fence + sticks), depth: 1.0 }];
  },
  // 錢：一串串銅錢堆上牛車
  coins() {
    const R = rng(9), [ld, lg] = lamp(1500, 360, 420, 0.4);
    const str = (x, y) => `<g>${[...Array(12)].map((_, i) => `<circle cx="${x + i * 14}" cy="${y + Math.sin(i / 2) * 6}" r="11" fill="#b08850" stroke="#6b4a2e" stroke-width="3"/>`).join("")}</g>`;
    let pile = ""; for (let r = 0; r < 6; r++) for (let c = 0; c < 4 - (r > 3 ? 1 : 0); c++) pile += str(560 + c * 180 + R() * 20 + r * 12, 700 - r * 28);
    const cart = `<rect x="520" y="730" width="820" height="40" fill="#3a2418"/><circle cx="640" cy="820" r="70" fill="none" stroke="#24150f" stroke-width="16"/><circle cx="1220" cy="820" r="70" fill="none" stroke="#24150f" stroke-width="16"/><path d="M1340 745 L1600 760" stroke="#24150f" stroke-width="14"/>`;
    const ox = `<g fill="#0c0705"><ellipse cx="1700" cy="760" rx="140" ry="70"/><rect x="1600" y="790" width="22" height="110"/><rect x="1770" y="790" width="22" height="110"/><circle cx="1840" cy="720" r="44"/><path d="M1860 690 l40 -30 M1830 685 l-10 -40" stroke="#0c0705" stroke-width="10"/></g>`;
    return [{ svg: SC.gate()[0].svg, depth: 0.08 }, { svg: V(lg, ld), depth: 0.2 }, { svg: V(`<rect y="880" width="1920" height="200" fill="#1d110c"/>` + cart + pile + ox), depth: 0.9 }];
  },
  // 長路：遠山、驛道、牽驢的旅人
  road() {
    const g = id("s");
    const hills = `<path d="M0 640 Q300 520 600 600 T1200 580 T1920 610 L1920 1080 L0 1080 Z" fill="#4a2e20" opacity="0.8"/><path d="M0 720 Q400 640 800 700 T1920 690 L1920 1080 L0 1080 Z" fill="#2e1c14"/>`;
    const road = `<path d="M860 720 Q900 820 700 1080 L1260 1080 Q1000 820 1000 720 Z" fill="#5a3a26" opacity="0.8"/>`;
    const donkey = `<g fill="#0c0705"><ellipse cx="1120" cy="900" rx="80" ry="40"/><rect x="1060" y="920" width="14" height="70"/><rect x="1160" y="920" width="14" height="70"/><path d="M1190 880 L1230 830 L1250 840 L1215 895 Z"/><path d="M1232 828 l-6 -30 M1244 832 l4 -30" stroke="#0c0705" stroke-width="8"/></g>${person(1000, 990, 1.4)}`;
    return [{ svg: V(`<rect width="1920" height="1080" fill="url(#${g})"/><circle cx="1450" cy="430" r="70" fill="#ffd9a0" opacity="0.85"/>`, grad(g, "#2a1712", "#d08a48")), depth: 0.08 },
      { svg: V(hills), depth: 0.3 }, { svg: V(road + donkey), depth: 0.9 }];
  },
  // 夜讀：紗囊裡的螢光、書卷、伏案剪影
  firefly() {
    const R = rng(5), g = id("f");
    const bugs = [...Array(26)].map(() => `<circle cx="${960 + (R() - 0.5) * 120}" cy="${520 + (R() - 0.5) * 140}" r="${3 + R() * 3}" fill="#d8ff8a" opacity="${0.5 + R() * 0.5}"/>`).join("");
    const bag = `<circle cx="960" cy="520" r="220" fill="url(#${g})"/><ellipse cx="960" cy="520" rx="90" ry="110" fill="#e8f0d0" opacity="0.12" stroke="#e8f0d0" stroke-opacity="0.35" stroke-width="3"/><path d="M960 410 L960 300" stroke="#8a7a5a" stroke-width="4"/>${bugs}`;
    const desk = `<rect x="560" y="760" width="800" height="30" fill="#1e140e"/><rect x="760" y="738" width="400" height="22" fill="#a89270" opacity="0.6"/>`;
    return [{ svg: V(`<rect width="1920" height="1080" fill="#07090e"/>`), depth: 0.1 }, { svg: V(bag + desk, glow(g, "#d8ff8a", 0.22)), depth: 0.6 },
      { svg: V(`<g fill="#020304"><circle cx="1180" cy="600" r="44"/><circle cx="1180" cy="548" r="18"/><path d="M1080 1000 Q1075 720 1130 655 L1230 655 Q1290 720 1290 1000 Z"/></g>`), depth: 1.0 }];
  },
  // 磨鏡：一面銅鏡、磨鏡人與挑擔
  mirror() {
    const g = id("mr"), [ld, lg] = lamp(560, 420, 380, 0.4);
    const m = `<circle cx="1180" cy="520" r="230" fill="url(#${g})" stroke="#6b4a2e" stroke-width="18"/><circle cx="1180" cy="520" r="40" fill="#6b4a2e"/>`;
    const man = `<g fill="#0c0705"><circle cx="720" cy="600" r="44"/><circle cx="720" cy="546" r="18"/><path d="M620 900 Q630 700 670 660 L770 660 Q810 700 820 900 Z"/><path d="M760 700 L960 600 L975 625 L780 730 Z"/></g>`;
    const pole = `<path d="M300 760 L560 700" stroke="#3a2418" stroke-width="12"/><rect x="250" y="760" width="110" height="120" fill="#3a2418"/>`;
    return [{ svg: wall("#1a110c", "#2e1d13"), depth: 0.1 }, { svg: V(lg, ld), depth: 0.3 },
      { svg: V(m + man + pole + `<rect y="900" width="1920" height="180" fill="#160d09"/>`, `<radialGradient id="${g}" cx="0.4" cy="0.35"><stop offset="0" stop-color="#f6e2b0"/><stop offset="0.6" stop-color="#c9a060"/><stop offset="1" stop-color="#7a5a30"/></radialGradient>`), depth: 0.9 }];
  },
};
