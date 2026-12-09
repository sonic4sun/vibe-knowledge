// 如果你活在古代 · 第 5 期：唐朝人出遠門要先辦簽證（鏡頭表；組裝邏輯在 ../../shared/ep.js）
import { episode } from "../../shared/ep.js";

const A2 = "#e2b45a";
// 一張過所：紙＋一路的查驗簽名（代碼示意）
const PASS = { x: 1120, y: 200, w: 640, h: 600, lines: [
  { d: "M40 40 H600 V560 H40 Z", color: "#d9c49a", width: 6 },
  ...[0, 1, 2, 3, 4, 5].map((i) => ({ d: `M${520 - i * 80} 80 V${300 + (i % 2) * 60}`, color: "#a8977c", width: 5 })) ],
  blocks: [{ x: 120, y: 400, w: 90, h: 90, fill: "rgba(217,71,43,0.6)", stroke: "#d9472b" }, { x: 260, y: 430, w: 90, h: 90, fill: "rgba(217,71,43,0.6)", stroke: "#d9472b" }, { x: 400, y: 410, w: 90, h: 90, fill: "rgba(217,71,43,0.6)", stroke: "#d9472b" }],
  labels: [["過所", 60, -10, A2], ["代碼示意", 40, 570, "#a8977c"]] };
const E = episode({ n: 5, title: "唐朝人出遠門要先辦簽證", shots: [
  { beats: ["B01"], scene: "road", dim: 0.3, items: [
    { kw: "唐僧", sub: "玄奘", at: "B01+0.3", y: 220, size: 140, color: A2 },
    { stamp: "偷渡出國", at: "B01.hook+0.4", y: 500, size: 140 } ] },
  { beats: ["B02"], scene: "road", pan: [70, 0], dim: 0.45, items: [
    { ask: "換你：收好行李，就能出門嗎？", tag: "唐朝 · 出遠門", at: "B02.you" } ] },
  { beats: ["B03"], items: [{ series: true, at: "B03+0.05" }] },
  { beats: ["B04"], scene: "office", dim: 0.45, items: [
    { cut: PASS, at: "B04.pass" },
    { kw: "過所", sub: "古代的通行證", at: "B04.pass", x: 600, y: 240, size: 170, color: A2 },
    { stamp: "沒有它，過不了關", at: "B04@沒有", x: 600, y: 600, size: 80 } ] },
  { beats: ["B05"], scene: "road", dim: 0.45, foot: "吐魯番出土唐開元二十年（732）石染典過所", items: [
    { kw: "石染典", sub: "西元 732 年 · 商人", at: "B05.doc", x: 600, y: 220, size: 130 },
    { kw: "瓜州 → 沙州", at: "B05@瓜州", x: 600, y: 480, size: 90, color: A2 },
    { kw: "帶了誰 · 幾頭牲口 · 去哪", at: "B05.list", y: 720, size: 64 } ] },
  { beats: ["B06"], scene: "office", pan: [60, 0], dim: 0.5, items: [
    { cut: PASS, at: "B06+0.1" },
    { kw: "每過一關 · 簽一次名", at: "B06.stamp", x: 600, y: 300, size: 76 },
    { stamp: "蓋滿章的護照", at: "B06@一張過所", x: 600, y: 560, size: 90 } ] },
  { beats: ["B07"], scene: "court", dim: 0.4, foot: "《唐律疏議·衛禁》第 82 條：「諸私度關者，徒一年。越度者，加一等」", items: [
    { quote: "私度關者\n徒一年", src: "《唐律疏議·衛禁》", at: "B07.law", until: "B07.law+1.6" },
    { counter: { label: "罰做苦工", suffix: " 年", x: 620, y: 360, size: 200 }, keys: [["B07@一年", 1]] },
    { stamp: "翻牆：罪加一等", at: "B07.climb", x: 620, y: 640, size: 80 } ] },
  { beats: ["B08"], scene: "gate", dim: 0.4, foot: "慧立、彥悰《大慈恩寺三藏法師傳》：「時國政尚新，疆埸未遠，禁約百姓不許出蕃」", items: [
    { kw: "玄奘", sub: "要去印度取經", at: "B08+0.4", y: 220, size: 140 },
    { stamp: "百姓不准出國", at: "B08.ban", y: 520, size: 110 } ] },
  { beats: ["B09"], scene: "gate", pan: [60, 0], dim: 0.45, foot: "《大慈恩寺三藏法師傳》：涼州都督李大亮「逼還京」", items: [
    { kw: "涼州都督", at: "B09+0.3", y: 240, size: 110 },
    { stamp: "回長安去", at: "B09.back+1.6", y: 520, size: 130 } ] },
  { beats: ["B10"], scene: "marketDark", dim: 0.4, foot: "《大慈恩寺三藏法師傳》：涼州訪牒", items: [
    { quote: "有僧字玄奘\n欲入西蕃\n所在州縣\n宜嚴候捉", src: "涼州發的通緝令", at: "B10.wanted", until: "B10.wanted+3.5" },
    { stamp: "通緝令", at: "B10+0.4", x: 600, y: 380, size: 150 } ] },
  { beats: ["B11"], scene: "inn", dim: 0.4, foot: "《大慈恩寺三藏法師傳》：州吏李昌「即於前裂壞之」", items: [
    { kw: "李昌", sub: "瓜州的小官", at: "B11+0.3", x: 600, y: 200, size: 120 },
    { kw: "「師不是此耶？」", at: "B11@師不是", x: 600, y: 440, size: 72, color: A2 },
    { stamp: "當面撕掉", at: "B11.tear", x: 1300, y: 440, size: 110 },
    { kw: "「師須早去」", at: "B11@師須", y: 700, size: 80, color: A2 } ] },
  { beats: ["B12"], scene: "road", zoom: [1.1, 1.0], dim: 0.4, foot: "《大慈恩寺三藏法師傳》：玉門關外「又有五烽……各相去百里，中無水草」", items: [
    { counter: { label: "玉門關外的烽火台", suffix: " 座", y: 220, size: 150 }, keys: [["B12.fire-0.8", 5]] },
    { kw: "每座相隔一百里 · 沒水沒草", at: "B12.fire", y: 470, size: 64 },
    { kw: "白天躲沙溝 · 天黑偷水", at: "B12.night", y: 640, size: 72, color: A2 } ] },
  { beats: ["B13"], scene: "marketDark", pan: [-60, 0], dim: 0.4, foot: "《大慈恩寺三藏法師傳》：「有一箭颯來，幾中於膝」", items: [
    { stamp: "一箭飛來", at: "B13.arrow", y: 220, size: 130 },
    { quote: "我是僧\n從京師來\n汝莫射我", src: "玄奘", at: "B13.shout", until: "B13.shout+2" },
    { kw: "別射我！", at: "B13@我是和尚", x: 620, y: 620, size: 110, color: A2 } ] },
  { beats: ["B14"], scene: "gate", dim: 0.45, foot: "《大慈恩寺三藏法師傳》：校尉王祥「盛水及耖餅自送至十餘里」", items: [
    { kw: "校尉 王祥", at: "B14+0.3", y: 220, size: 110 },
    { kw: "送水 · 送餅 · 送十幾里", at: "B14.help", y: 450, size: 76, color: A2 },
    { stamp: "就說是我叫你來的", at: "B14@就說", y: 660, size: 76 } ] },
  { beats: ["B15"], scene: "court", dim: 0.4, items: [
    { kw: "十幾年後", at: "B15+0.2", y: 200, size: 100 },
    { kw: "唐太宗親自接見", at: "B15.return+0.8", y: 400, size: 100, color: A2 },
    { stamp: "偷渡客 → 貴賓", at: "B15@偷渡客", y: 640, size: 100 } ] },
  { beats: ["B16"], scene: "road", dim: 0.45, items: [
    { kw: "護照 ＋ 機票", at: "B16+0.2", y: 300, size: 110 },
    { stamp: "先拿過所", at: "B16.now+0.6", y: 560, size: 120 } ] },
  { beats: ["B17"], scene: "inn", dim: 0.62, items: [
    { ask: "如果你是李昌，你會撕掉通緝令嗎？", tag: "留言告訴我", at: "B17.ask" },
    { kw: "下期：囊螢夜讀要抓幾隻螢火蟲？", at: "B17@下一期", y: 760, size: 50, color: A2 } ] },
] });

export const { COLD, TAIL, meta, hits, blur, clips, music, sfx, sections } = E;
export const build = (ctx) => E.build(ctx, import.meta.url);
