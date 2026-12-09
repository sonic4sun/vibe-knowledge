// 如果你活在古代 · 第 4 期：唐朝人買房要幾台牛車載錢（鏡頭表；組裝邏輯在 ../../shared/ep.js）
import { episode } from "../../shared/ep.js";

const A2 = "#e2b45a";
// 一枚開元通寶：外圓內方（代碼示意）
const COIN = { x: 1180, y: 250, w: 560, h: 560, lines: [
  { d: "M280 40 A240 240 0 1 1 279.9 40 Z", color: "#c9a060", width: 16 },
  { d: "M220 220 H340 V340 H220 Z", color: "#c9a060", width: 12 }],
  labels: [["開", 255, 80, "#c9a060"], ["元", 255, 400, "#c9a060"], ["通", 410, 240, "#c9a060"], ["寶", 100, 240, "#c9a060"], ["代碼示意", 10, 520, "#a8977c"]], labelSize: 60 };
const E = episode({ n: 4, title: "唐朝人買房要幾台牛車載錢", shots: [
  { beats: ["B01"], scene: "coins", dim: 0.35, foot: "「腰纏十萬貫，騎鶴下揚州」語出南朝梁殷芸《小說》", items: [
    { quote: "腰纏十萬貫\n騎鶴下揚州", src: "古人的發財夢", at: "B01+0.3", until: "B01.hook" },
    { kw: "十萬貫有多重？", at: "B01@問題", x: 620, y: 420, size: 96, color: A2 } ] },
  { beats: ["B02"], scene: "road", dim: 0.45, items: [
    { ask: "換你：一千貫錢，有多重？", tag: "長安 → 揚州", at: "B02.you" } ] },
  { beats: ["B03"], items: [{ series: true, at: "B03+0.05" }] },
  { beats: ["B04"], scene: "office", dim: 0.45, foot: "《舊唐書·食貨志上》：開元通寶「積十文重一兩，一千文重六斤四兩」", items: [
    { cut: COIN, at: "B04.coin" },
    { kw: "開元通寶", sub: "西元 621 年", at: "B04.coin", x: 600, y: 200, size: 110, color: A2 },
    { kw: "一千文 ＝ 六斤四兩", at: "B04.thousand", x: 600, y: 470, size: 72 },
    { stamp: "約 4 公斤", at: "B04@換成", x: 600, y: 660, size: 100 } ] },
  { beats: ["B05"], scene: "coins", pan: [60, 0], dim: 0.3, items: [
    { kw: "一貫 ＝ 一千文", at: "B05.guan", y: 200, size: 90 },
    { counter: { label: "一千貫錢的重量", suffix: " 公斤", y: 440, size: 180 }, keys: [["B05.guan+0.8", 4], ["B05.ton", 4000]] },
    { stamp: "四噸", at: "B05@四噸", y: 680, size: 130 } ] },
  { beats: ["B06"], scene: "coins", dim: 0.5, items: [
    { counter: { label: "腰纏十萬貫（用唐朝的錢算）", suffix: " 噸", y: 300, size: 200 }, keys: [["B06.calc-0.5", 0], ["B06.calc+0.4", 400]] },
    { kw: "≈ 幾十頭大象", at: "B06.elephant", y: 580, size: 96, color: A2 },
    { stamp: "仙鶴先走", at: "B06@仙鶴", y: 760, size: 90 } ] },
  { beats: ["B07"], scene: "crowd", dim: 0.45, foot: "杜佑《通典·食貨七》：開元十三年「米斗至十三文」，「絹一疋二百一十二文」", items: [
    { kw: "一斗米 ＝ 13 文", at: "B07.rice", y: 220, size: 100 },
    { kw: "一匹絹 ＝ 212 文", at: "B07@一匹", y: 400, size: 100 },
    { stamp: "一貫 ≈ 七十多斗米", at: "B07.enough", y: 620, size: 80 } ] },
  { beats: ["B08"], scene: "office", pan: [60, 0], dim: 0.45, foot: "《新唐書·食貨志四》：「命市井交易，以綾、羅、絹、布、雜貨與錢兼用」", items: [
    { kw: "銅錢不夠用", at: "B08+0.4", y: 220, size: 100 },
    { kw: "綾 · 羅 · 絹 · 布", at: "B08.silk", y: 420, size: 100, color: A2 },
    { stamp: "一匹布＝錢", at: "B08.cloth", y: 640, size: 110 } ] },
  { beats: ["B09"], scene: "gate", dim: 0.4, foot: "白居易〈賣炭翁〉", items: [
    { quote: "半匹紅紗一丈綾\n繫向牛頭充炭直", src: "白居易〈賣炭翁〉", at: "B09.pay", until: "B09.pay+3" },
    { kw: "一整車炭", at: "B09+0.4", x: 620, y: 280, size: 110 },
    { stamp: "就算付錢", at: "B09@就算", x: 620, y: 560, size: 110 } ] },
  { beats: ["B10"], scene: "road", dim: 0.45, foot: "《新唐書·食貨志四》：「委錢諸道進奏院及諸軍、諸使富家，以輕裝趨四方，合券乃取之，號『飛錢』」", items: [
    { kw: "飛錢", at: "B10.fly", y: 200, size: 170, color: A2 },
    { kw: "交錢 → 換憑證", at: "B10@換一張", y: 450, size: 84 },
    { kw: "兩張一對 → 領錢", at: "B10.ticket+1.5", y: 620, size: 84 } ] },
  { beats: ["B11"], scene: "road", pan: [80, -20], dim: 0.35, items: [
    { stamp: "錢在天上飛", at: "B11.sky", y: 400, size: 130 } ] },
  { beats: ["B12"], scene: "court", dim: 0.4, foot: "《新唐書·食貨志四》：「京兆尹裴武請禁與商賈飛錢者，廋索諸坊」；「家有滯藏，物價寖輕」", items: [
    { stamp: "禁止！", at: "B12.ban", y: 260, size: 150 },
    { kw: "錢藏在家 · 物價下跌", at: "B12.hide", y: 560, size: 80, color: A2 } ] },
  { beats: ["B13"], scene: "court", pan: [60, 0], dim: 0.45, foot: "《新唐書·食貨志四》：「每千錢增給百錢，然商人無至者」", items: [
    { kw: "每千錢多送一百", at: "B13.bonus", y: 240, size: 90 },
    { quote: "然商人\n無至者", src: "《新唐書·食貨志》", at: "B13.nobody", until: "B13.nobody+1.4" },
    { stamp: "一個人都沒來", at: "B13@一個人", x: 620, y: 560, size: 100 } ] },
  { beats: ["B14"], scene: "office", dim: 0.45, foot: "北宋「交子」，一般被視為世界上最早的紙幣之一", items: [
    { kw: "交子", sub: "宋朝 · 最早的紙幣之一", at: "B14.jiaozi", y: 300, size: 170, color: A2 } ] },
  { beats: ["B15"], scene: "coins", dim: 0.5, items: [
    { kw: "銅錢 → 飛錢 → 交子 → 手機", at: "B15+0.2", y: 300, size: 80 },
    { stamp: "四噸＝一個數字", at: "B15.now", y: 540, size: 100 } ] },
  { beats: ["B16"], scene: "coins", pan: [60, 0], dim: 0.55, items: [
    { ask: "給你十萬貫，但要自己搬，要不要？", tag: "留言告訴我", at: "B16.ask" },
    { kw: "下期：出遠門要先辦簽證", at: "B16@下一期", y: 760, size: 52, color: A2 } ] },
] });

export const { COLD, TAIL, meta, hits, blur, clips, music, sfx, sections } = E;
export const build = (ctx) => E.build(ctx, import.meta.url);
