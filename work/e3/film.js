// 如果你活在古代 · 第 3 期：唐朝晚上出門會被打（鏡頭表；組裝邏輯在 ../../shared/ep.js）
import { episode } from "../../shared/ep.js";

const A2 = "#e2b45a";
// 長安棋盤：坊格線稿（代碼示意）
const GRID = { x: 1060, y: 190, w: 720, h: 640, lines: [
  ...[0, 1, 2, 3, 4, 5, 6].map((i) => ({ d: `M${40 + i * 100} 40 V600`, color: "#a8977c", width: 4 })),
  ...[0, 1, 2, 3, 4, 5].map((i) => ({ d: `M40 ${40 + i * 112} H640`, color: "#a8977c", width: 4 })),
  { d: "M340 40 V600", color: A2, width: 10 }],
  blocks: [{ x: 252, y: 266, w: 76, h: 90, fill: "rgba(217,71,43,0.55)", stroke: "#d9472b" }],
  labels: [["朱雀大街", 352, 0, A2], ["你住的坊", 220, 370, "#d9472b"], ["代碼示意", 20, 610, "#a8977c"]] };
const E = episode({ n: 3, title: "唐朝晚上出門會被打", shots: [
  { beats: ["B01"], scene: "marketDark", dim: 0.3, foot: "《舊唐書·文苑傳下·溫庭筠》：「醉而犯夜，為虞候所擊，敗面折齒」", items: [
    { kw: "溫庭筠", sub: "唐朝大詩人", at: "B01+0.3", y: 220, size: 120 },
    { stamp: "牙齒都斷了", at: "B01.teeth+0.6", y: 520, size: 120 } ] },
  { beats: ["B02"], scene: "marketDark", pan: [70, 0], dim: 0.45, items: [
    { ask: "換你：天黑了，想上街買吃的？", tag: "唐朝 · 長安", at: "B02.you" } ] },
  { beats: ["B03"], items: [{ series: true, at: "B03+0.05" }] },
  { beats: ["B04"], scene: "court", dim: 0.4, foot: "《唐律疏議·雜律》第 406 條「犯夜」", items: [
    { quote: "諸犯夜者\n笞二十", src: "《唐律疏議·雜律》", at: "B04.law", until: "B04.law+1.6" },
    { counter: { label: "竹板", suffix: " 下", x: 620, y: 420, size: 200 }, keys: [["B04.twenty-0.6", 0], ["B04.twenty+0.4", 20]] } ] },
  { beats: ["B05"], scene: "gate", dim: 0.35, foot: "《新唐書·百官志》：「日暮，鼓八百聲而門閉」", items: [
    { kw: "閉門鼓後 · 開門鼓前", at: "B05.drum", y: 220, size: 80 },
    { counter: { label: "太陽下山後的鼓聲", suffix: " 下", y: 470, size: 190 }, keys: [["B05.eight-0.8", 0], ["B05.eight+0.6", 800]] },
    { stamp: "門全關", at: "B05@全部", y: 720, size: 100 } ] },
  { beats: ["B06"], scene: "gate", pan: [40, -10], dim: 0.55, items: [
    { cut: GRID, at: "B06+0.2" },
    { kw: "一百多個坊", at: "B06@一百", x: 560, y: 300, size: 100 },
    { stamp: "被關在格子裡", at: "B06.fang", x: 560, y: 560, size: 90 } ] },
  { beats: ["B07"], scene: "inn", dim: 0.35, foot: "《通典·食貨三》：坊「別置正一人，掌坊門管鑰，督察姦非」", items: [
    { kw: "坊正", sub: "掌坊門管鑰", at: "B07.key", x: 600, y: 260, size: 150, color: A2 },
    { stamp: "天黑上鎖", at: "B07@天黑", x: 600, y: 580, size: 100 } ] },
  { beats: ["B08"], scene: "inn", pan: [60, 0], dim: 0.4, foot: "《唐律疏議》：「既云閉門鼓後、開門鼓前禁行，明禁出坊外者」", items: [
    { kw: "坊裡 OK · 上大街 NO", at: "B08.inside", y: 330, size: 84 } ] },
  { beats: ["B09"], scene: "marketDark", dim: 0.45, foot: "《唐律疏議》：公事急速及吉、凶、疾病，「皆須得本縣或本坊文牒，然始合行」", items: [
    { kw: "公事 · 婚喪 · 生病", at: "B09+0.4", y: 200, size: 80 },
    { kw: "要先拿證明", at: "B09.ill", y: 400, size: 110, color: A2 },
    { stamp: "牙痛也不行", at: "B09.paper+1.4", y: 640, size: 110 } ] },
  { beats: ["B10"], scene: "marketDark", pan: [-70, 0], dim: 0.4, foot: "《新唐書·百官志》：「乙夜，街使以騎卒循行嘂謼，武官暗探」", items: [
    { kw: "騎兵巡邏 · 邊走邊喊", at: "B10.patrol", y: 300, size: 84 },
    { kw: "暗處還有人偷看", at: "B10.spy", y: 520, size: 84, color: A2 } ] },
  { beats: ["B11"], scene: "marketDark", dim: 0.35, foot: "《舊唐書·溫庭筠傳》：「醉而犯夜，為虞候所擊，敗面折齒方還……乃兩釋之」", items: [
    { quote: "醉而犯夜\n敗面折齒", src: "《舊唐書·溫庭筠傳》", at: "B11+0.6", until: "B11.ow" },
    { stamp: "兩邊都放了", at: "B11.both", x: 620, y: 420, size: 100 } ] },
  { beats: ["B12"], scene: "gate", pan: [0, -20], zoom: [1.1, 1.0], dim: 0.25, foot: "《新唐書·百官志》：「五更二點，鼓自內發……鼓三千撾，辨色而止」", items: [
    { counter: { label: "天亮的開門鼓", suffix: " 下", y: 380, size: 190 }, keys: [["B12.dawn", 0], ["B12@三千", 3000]] } ] },
  { beats: ["B13"], scene: "crowd", dim: 0.35, foot: "蘇味道〈正月十五夜〉", items: [
    { quote: "火樹銀花合\n星橋鐵鎖開", src: "蘇味道〈正月十五夜〉", at: "B13.yuan+1", until: "B13.lock" },
    { kw: "元宵", sub: "唯一可以整晚不回家", at: "B13.yuan", x: 620, y: 260, size: 150, color: A2 },
    { stamp: "金吾不禁夜", at: "B13.jinwu", x: 620, y: 580, size: 90 } ] },
  { beats: ["B14"], scene: "crowd", pan: [70, 0], dim: 0.35, items: [
    { kw: "宋朝 · 夜市開到深夜", at: "B14.song", y: 330, size: 90 } ] },
  { beats: ["B15"], scene: "marketDark", dim: 0.5, items: [
    { kw: "半夜叫外送", at: "B15+0.2", y: 300, size: 110 },
    { stamp: "笞二十", at: "B15.now+0.8", y: 540, size: 140 } ] },
  { beats: ["B16"], scene: "inn", dim: 0.5, items: [
    { ask: "被關在坊裡的晚上，你會做什麼？", tag: "留言告訴我", at: "B16.ask" },
    { kw: "下期：買房要幾台牛車載錢？", at: "B16@下一期", y: 760, size: 52, color: A2 } ] },
] });

export const { COLD, TAIL, meta, hits, blur, clips, music, sfx, sections } = E;
export const build = (ctx) => E.build(ctx, import.meta.url);
