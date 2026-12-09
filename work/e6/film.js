// 如果你活在古代 · 第 6 期：囊螢夜讀要抓幾隻螢火蟲（鏡頭表；組裝邏輯在 ../../shared/ep.js）
import { episode } from "../../shared/ep.js";

const A2 = "#e2b45a";
// 一面牆、一個洞、一束光（代碼示意）
const WALL = { x: 1100, y: 220, w: 660, h: 560, lines: [
  { d: "M330 20 V540", color: "#a8977c", width: 18 },
  { d: "M60 280 H330", color: "#ffd28a", width: 4 }, { d: "M60 240 L330 270", color: "#ffd28a", width: 3 }, { d: "M60 320 L330 290", color: "#ffd28a", width: 3 }],
  blocks: [{ x: 318, y: 262, w: 26, h: 36, r: 6, fill: "rgba(255,210,138,0.9)", stroke: "#ffd28a" }],
  labels: [["鄰居家（有燭）", 360, 120, "#ffd28a"], ["你家", 120, 120, "#a8977c"], ["代碼示意", 20, 520, "#a8977c"]], labelSize: 30 };
const E = episode({ n: 6, title: "囊螢夜讀要抓幾隻螢火蟲", shots: [
  { beats: ["B01"], scene: "study", dim: 0.35, items: [
    { kw: "晚上想讀書？", at: "B01+0.3", y: 240, size: 110 },
    { stamp: "家裡有沒有油", at: "B01.hook+0.4", y: 500, size: 120 } ] },
  { beats: ["B02"], scene: "firefly", dim: 0.3, items: [
    { ask: "換你：點不起燈，還想看書？", tag: "窮書生的夜晚", at: "B02.you" } ] },
  { beats: ["B03"], items: [{ series: true, at: "B03+0.05" }] },
  { beats: ["B04"], scene: "firefly", dim: 0.15, foot: "《晉書·車胤傳》：「家貧不常得油，夏月則練囊盛數十螢火以照書，以夜繼日焉」", items: [
    { kw: "車胤", sub: "晉朝", at: "B04+0.3", x: 520, y: 200, size: 120 },
    { quote: "家貧不常得油\n夏月則練囊\n盛數十螢火\n以照書", src: "《晉書·車胤傳》", at: "B04.oil", until: "B04.bag+1.5" },
    { stamp: "幾十隻螢火蟲", at: "B04.bag+1.8", x: 520, y: 520, size: 90 } ] },
  { beats: ["B05"], scene: "firefly", pan: [50, 0], dim: 0.2, items: [
    { kw: "囊螢夜讀", at: "B05+0.2", y: 200, size: 120, color: A2 },
    { kw: "一閃 · 一閃", at: "B05.q1+0.8", y: 440, size: 100 },
    { stamp: "讀一個字，暗一下", at: "B05.blink", y: 660, size: 80 } ] },
  { beats: ["B06"], scene: "firefly", dim: 0.3, items: [
    { kw: "夏月", sub: "只有夏天抓得到", at: "B06.summer", y: 260, size: 160, color: A2 },
    { stamp: "那冬天呢？", at: "B06@冬天", y: 600, size: 110 } ] },
  { beats: ["B07"], scene: "gate", dim: 0.45, foot: "《三字經》：「如囊螢，如映雪，家雖貧，學不輟」", items: [
    { kw: "孫康 · 映雪", sub: "借雪地反光讀書", at: "B07+0.3", y: 240, size: 120 },
    { quote: "如囊螢\n如映雪", src: "《三字經》", at: "B07@三字經", until: "B07@三字經+1.5" } ] },
  { beats: ["B08"], scene: "study", dim: 0.45, foot: "《西京雜記》卷二：匡衡「勤學而無燭。鄰舍有燭而不逮，衡乃穿壁引其光」", items: [
    { cut: WALL, at: "B08.wall" },
    { kw: "匡衡", sub: "漢朝", at: "B08+0.3", x: 560, y: 220, size: 120 },
    { stamp: "鑿壁偷光", at: "B08.hole+0.6", x: 560, y: 520, size: 120 } ] },
  { beats: ["B09"], scene: "office", dim: 0.45, foot: "《西京雜記》卷二：「與其傭作，而不求償……願得主人書遍讀之」", items: [
    { kw: "當傭人 · 不要工錢", at: "B09.nopay", y: 260, size: 90 },
    { stamp: "只想讀你家的書", at: "B09.read", y: 540, size: 100 } ] },
  { beats: ["B10"], scene: "court", dim: 0.4, foot: "韓翃〈寒食〉", items: [
    { quote: "日暮漢宮傳蠟燭\n輕煙散入五侯家", src: "韓翃〈寒食〉", at: "B10.candle", until: "B10.candle+3" },
    { kw: "燈油要錢 · 蠟燭更貴", at: "B10+0.4", x: 620, y: 240, size: 70 },
    { stamp: "權貴才有蠟燭", at: "B10.five", x: 620, y: 560, size: 90 } ] },
  { beats: ["B11"], scene: "hall", dim: 0.55, foot: "歐陽修《歸田錄》：寇萊公「自少年富貴，不點油燈，尤好夜宴劇飲，雖寢室亦燃燭達旦」", items: [
    { kw: "寇準", sub: "宋朝 · 反面教材", at: "B11+0.3", y: 200, size: 130 },
    { kw: "臥室點蠟燭到天亮", at: "B11.kou+1.5", y: 470, size: 80, color: A2 },
    { kw: "鄧州花蠟燭", at: "B11.deng", y: 680, size: 70 } ] },
  { beats: ["B12"], scene: "privy", dim: 0.4, foot: "《歸田錄》：「後人至官舍，見廁溷間燭淚在地，往往成堆」", items: [
    { stamp: "廁所滿地燭淚", at: "B12.drip", y: 380, size: 120 } ] },
  { beats: ["B13"], scene: "study", dim: 0.4, foot: "《歸田錄》：杜祁公「在官未嘗燃官燭，油燈一炷，熒然欲滅，與客相對清談而已」", items: [
    { kw: "杜衍", at: "B13+0.3", x: 560, y: 220, size: 120 },
    { kw: "一盞快熄的小油燈", at: "B13.du", x: 560, y: 480, size: 76, color: A2 } ] },
  { beats: ["B14"], scene: "firefly", dim: 0.25, items: [
    { kw: "囊螢 · 映雪 · 鑿壁偷光", at: "B14+0.2", y: 260, size: 80 },
    { stamp: "沒有光，也要讀", at: "B14.point+1", y: 520, size: 110 } ] },
  { beats: ["B15"], scene: "study", dim: 0.45, items: [
    { kw: "一按開關就有燈", at: "B15+0.3", y: 280, size: 96 },
    { stamp: "光多到熬夜", at: "B15.now+1.2", y: 540, size: 110 } ] },
  { beats: ["B16"], scene: "firefly", dim: 0.4, items: [
    { ask: "囊螢、映雪、鑿壁偷光，你選哪個？", tag: "留言告訴我", at: "B16.ask" },
    { kw: "下期：古代的鏡子，為什麼要請人磨？", at: "B16@下一期", y: 760, size: 48, color: A2 } ] },
] });

export const { COLD, TAIL, meta, hits, blur, clips, music, sfx, sections } = E;
export const build = (ctx) => E.build(ctx, import.meta.url);
