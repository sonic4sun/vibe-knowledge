// 如果你活在古代 · 第 7 期：古代的鏡子要請人來磨（鏡頭表；組裝邏輯在 ../../shared/ep.js）
import { episode } from "../../shared/ep.js";

const A2 = "#e2b45a";
// 銅鏡背面：圓、鈕、一圈葡萄藤（代碼示意）
const BACK = { x: 1150, y: 230, w: 600, h: 600, lines: [
  { d: "M300 30 A270 270 0 1 1 299.9 30 Z", color: "#c9a060", width: 14 },
  { d: "M300 110 A190 190 0 1 1 299.9 110 Z", color: "#8a6a3a", width: 6 },
  { d: "M140 300 Q200 180 300 160 Q420 170 460 300 Q420 430 300 440 Q180 430 140 300", color: "#a8c070", width: 6 }],
  blocks: [{ x: 270, y: 270, w: 60, h: 60, r: 30, fill: "rgba(201,160,96,0.9)", stroke: "#c9a060" }],
  labels: [["海獸葡萄鏡", 190, -40, A2], ["代碼示意", 20, 570, "#a8977c"]] };
const E = episode({ n: 7, title: "古代的鏡子要請人來磨", shots: [
  { beats: ["B01"], scene: "marketDark", dim: 0.35, foot: "裴鉶《傳奇·聶隱娘》", items: [
    { kw: "聶隱娘", sub: "唐朝小說裡的女刺客", at: "B01+0.3", y: 220, size: 130 },
    { stamp: "嫁給磨鏡少年", at: "B01.mirror", y: 520, size: 120 } ] },
  { beats: ["B02"], scene: "mirror", dim: 0.45, items: [
    { ask: "換你：鏡子越照越模糊，找誰？", tag: "唐朝 · 家裡", at: "B02.you" } ] },
  { beats: ["B03"], items: [{ series: true, at: "B03+0.05" }] },
  { beats: ["B04"], scene: "mirror", dim: 0.3, foot: "《淮南子·脩務訓》：「明鏡之始下型，矇然未見形容」", items: [
    { kw: "銅鏡", sub: "不是玻璃", at: "B04.bronze-0.5", x: 520, y: 200, size: 140, color: A2 },
    { quote: "明鏡之始下型\n矇然未見形容", src: "《淮南子·脩務訓》", at: "B04.fog", until: "B04.fog+2.5" },
    { stamp: "霧濛濛", at: "B04@霧濛濛", x: 520, y: 520, size: 120 } ] },
  { beats: ["B05"], scene: "mirror", pan: [50, 0], dim: 0.3, foot: "《淮南子·脩務訓》：「及其粉以玄錫，摩以白旃，鬢眉微豪，可得而察」", items: [
    { kw: "錫粉 ＋ 白毛氈", at: "B05.tin", x: 520, y: 220, size: 90 },
    { kw: "一遍一遍地磨", at: "B05@一遍", x: 520, y: 400, size: 80 },
    { stamp: "連眉毛都看清", at: "B05.clear+0.6", x: 520, y: 620, size: 90 } ] },
  { beats: ["B06"], scene: "mirror", dim: 0.45, items: [
    { kw: "銅會氧化", at: "B06.rust", y: 260, size: 120 },
    { stamp: "又霧了，再磨", at: "B06@重新", y: 540, size: 110 } ] },
  { beats: ["B07"], scene: "study", dim: 0.5, items: [
    { cut: BACK, at: "B07+0.2" },
    { kw: "正面照人", at: "B07@正面", x: 560, y: 300, size: 100 },
    { kw: "背面是藝術品", at: "B07@背面是", x: 560, y: 500, size: 100, color: A2 } ] },
  { beats: ["B08"], scene: "crowd", dim: 0.4, items: [
    { kw: "磨鏡人", sub: "挑著擔子 · 走街串巷", at: "B08.job", y: 260, size: 160, color: A2 } ] },
  { beats: ["B09"], scene: "marketDark", pan: [60, 0], dim: 0.4, foot: "裴鉶《傳奇·聶隱娘》（收入《太平廣記》）", items: [
    { kw: "從小學刺殺", at: "B09.nie", y: 240, size: 100 },
    { stamp: "只會磨鏡的少年", at: "B09.husband+0.8", y: 500, size: 100 } ] },
  { beats: ["B10"], scene: "mirror", dim: 0.45, items: [
    { kw: "大俠 × 磨鏡匠", at: "B10+0.2", y: 260, size: 110 },
    { kw: "最懂讓人看清自己", at: "B10.match+1.2", y: 520, size: 84, color: A2 } ] },
  { beats: ["B11"], scene: "court", dim: 0.4, foot: "《舊唐書·魏徵傳》", items: [
    { quote: "以銅為鏡\n以古為鏡\n以人為鏡", src: "唐太宗 ·《舊唐書》", at: "B11.taizong", until: "B11.taizong+4" },
    { kw: "正衣冠", at: "B11@正衣冠", x: 620, y: 240, size: 90 },
    { kw: "知興替", at: "B11@知興替", x: 620, y: 420, size: 90 },
    { kw: "明得失", at: "B11@明得失", x: 620, y: 600, size: 90, color: A2 } ] },
  { beats: ["B12"], scene: "court", pan: [-60, 0], dim: 0.45, foot: "《舊唐書·魏徵傳》：「今魏徵殂逝，遂亡一鏡矣」", items: [
    { kw: "魏徵", sub: "敢當面罵皇帝的大臣", at: "B12.wei-0.5", y: 220, size: 140 },
    { stamp: "遂亡一鏡矣", at: "B12.lost+0.4", y: 520, size: 120 } ] },
  { beats: ["B13"], scene: "mirror", dim: 0.5, items: [
    { kw: "明清 · 西洋玻璃鏡", at: "B13.glass-0.6", y: 240, size: 90 },
    { kw: "不會氧化 · 不用再磨", at: "B13.glass+1", y: 420, size: 80, color: A2 },
    { stamp: "磨鏡人消失", at: "B13.gone+0.8", y: 620, size: 110 } ] },
  { beats: ["B14"], scene: "study", dim: 0.4, foot: "《淮南子·脩務訓》：「夫學，亦人之砥錫也」", items: [
    { quote: "夫學\n亦人之砥錫也", src: "《淮南子·脩務訓》", at: "B14.last", until: "B14.last+2" },
    { kw: "讀書，就是磨亮自己", at: "B14@讀書", x: 620, y: 420, size: 80, color: A2 } ] },
  { beats: ["B15"], scene: "mirror", dim: 0.45, items: [
    { kw: "手機前鏡頭", at: "B15+0.3", y: 280, size: 110 },
    { stamp: "人人口袋一面鏡", at: "B15.now+2", y: 540, size: 100 } ] },
  { beats: ["B16"], scene: "study", dim: 0.5, items: [
    { kw: "如果你活在古代 · 第一季", at: "B16+0.3", y: 200, size: 60, color: A2 },
    { ask: "七集裡，你最想穿越回哪一集？", tag: "留言告訴我", at: "B16.ask", y: 420 } ] },
] });

export const { COLD, TAIL, meta, hits, blur, clips, music, sfx, sections } = E;
export const build = (ctx) => E.build(ctx, import.meta.url);
