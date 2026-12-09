// 如果你活在古代 · 第 2 期：古人上完廁所用什麼擦（鏡頭表；組裝邏輯在 ../../shared/ep.js）
import { episode } from "../../shared/ep.js";

const A2 = "#e2b45a";
const STICK = { x: 1180, y: 230, w: 600, h: 560, lines: [
  { d: "M120 520 L470 80", color: "#c9b27a", width: 26 }, { d: "M60 470 L150 430 L170 470 L80 510 Z", color: "#d9c49a", width: 8 }],
  labels: [["廁籌", 380, 60, A2], ["代碼示意", 20, 520, "#a8977c"]] };
const E = episode({ n: 2, title: "古人上完廁所用什麼擦", shots: [
  { beats: ["B01"], scene: "road", dim: 0.3, foot: "《中國印度見聞錄》（約 851 年，阿拉伯商人記述）", items: [
    { kw: "約 851 年 · 阿拉伯商人", at: "B01+0.3", y: 220, size: 60, color: A2 },
    { stamp: "用紙擦", at: "B01.hook+1.2", y: 420, size: 150 } ] },
  { beats: ["B02"], scene: "privy", dim: 0.4, items: [
    { ask: "換你：沒有衛生紙，你用什麼擦？", tag: "漢朝 · 茅坑", at: "B02.you" },
    { choices: [["樹葉", "", "#3c5a2e", "B02.guess"], ["石頭", "", "#5a5a5a", "B02.guess+0.25"], ["竹片", "", "#7a5a30", "B02.guess+0.5"]], y: 640, w: 300, pulse: "B02.guess+1" } ] },
  { beats: ["B03"], items: [{ series: true, at: "B03+0.05" }] },
  { beats: ["B04"], scene: "privy", pan: [60, 0], dim: 0.35, items: [
    { cut: STICK, at: "B04.stick" },
    { kw: "廁籌", sub: "竹片 · 木片", at: "B04.stick+0.3", x: 600, y: 300, size: 160, color: A2 },
    { stamp: "刮", at: "B04.scrape", x: 600, y: 620, size: 160 } ] },
  { beats: ["B05"], scene: "road", pan: [-50, 0], dim: 0.35, foot: "甘肅敦煌懸泉置遺址出土廁籌（約公元前 111 年至公元 109 年）", items: [
    { kw: "懸泉置", sub: "漢朝絲路驛站 · 甘肅敦煌", at: "B05+0.8", y: 260, size: 140 },
    { counter: { label: "廁籌的年紀", suffix: " 年", y: 600, size: 150 }, keys: [["B05.dig-1", 0], ["B05.dig", 2000]] } ] },
  { beats: ["B06"], scene: "road", dim: 0.5, foot: "Yeh 等，懸泉置廁籌寄生蟲卵研究（《International Journal of Paleopathology》等報導）", items: [
    { kw: "寄生蟲卵", at: "B06.egg", y: 240, size: 130, color: A2 },
    { kw: "敦煌養不活", at: "B06@敦煌", y: 450, size: 90 },
    { stamp: "走了上千公里", at: "B06.travel+1", y: 640, size: 96 } ] },
  { beats: ["B07"], scene: "study", dim: 0.35, foot: "顏之推《顏氏家訓·治家》：「其故紙有五經詞義，及賢達姓名，不敢穢用也」", items: [
    { quote: "故紙有五經詞義\n及賢達姓名\n不敢穢用", src: "《顏氏家訓·治家》", at: "B07.yan", until: "B07.yan+2.6" },
    { stamp: "沒寫字的？", at: "B07.mean", x: 620, y: 400, size: 110 } ] },
  { beats: ["B08"], scene: "crowd", dim: 0.4, items: [
    { kw: "唐朝 · 用紙擦", at: "B08.tang", y: 300, size: 110 },
    { kw: "紙不便宜 → 廁籌照用", at: "B08@紙不", y: 520, size: 70, color: A2 } ] },
  { beats: ["B09"], scene: "hall", dim: 0.55, foot: "《史記·外戚世家》：「上起更衣，子夫侍尚衣軒中，得幸」", items: [
    { kw: "更衣", sub: "＝ 上廁所（文雅版）", at: "B09.gengyi", y: 240, size: 150, color: A2 },
    { kw: "衛子夫", at: "B09@衛子夫", x: 620, y: 560, size: 90 },
    { stamp: "後來當上皇后", at: "B09.queen", x: 1300, y: 560, size: 80 } ] },
  { beats: ["B10"], scene: "hall", pan: [60, 0], dim: 0.55, foot: "《世說新語·汰侈》：「石崇廁常有十餘婢侍列……又與新衣著令出」", items: [
    { kw: "石崇的廁所", sub: "西晉首富", at: "B10+0.2", y: 200, size: 100 },
    { counter: { label: "站在廁所裡的婢女", suffix: "+ 人", x: 620, y: 520, size: 160 }, keys: [["B10.shi", 0], ["B10.shi+1", 10]] },
    { stamp: "換新衣出來", at: "B10.guest", x: 1300, y: 520, size: 90 },
    { kw: "只有王敦，一臉驕傲", at: "B10.wd", y: 760, size: 60, color: A2 } ] },
  { beats: ["B11"], scene: "hall", dim: 0.55, foot: "《世說新語·汰侈》注引《語林》：劉寔詣石崇", items: [
    { kw: "劉寔", at: "B11.liu", x: 620, y: 260, size: 120 },
    { stamp: "走錯臥室？", at: "B11.bed", y: 520, size: 120 } ] },
  { beats: ["B12"], scene: "hall", pan: [-60, 0], dim: 0.55, foot: "《世說新語·紕漏》：「見漆箱盛乾棗，本以塞鼻，王謂廁上亦下果，食遂至盡」", items: [
    { kw: "同一個王敦", at: "B12+0.2", y: 220, size: 100, color: A2 },
    { kw: "乾棗 ＝ 塞鼻子的", at: "B12@乾棗", y: 430, size: 80 },
    { stamp: "全部吃光", at: "B12.ate", y: 640, size: 120 } ] },
  { beats: ["B13"], scene: "inn", dim: 0.35, foot: "漢代虎形溺器「虎子」；唐避李虎諱改稱「馬子」（一般說法）", items: [
    { kw: "虎子", sub: "漢朝的夜壺", at: "B13.huzi", x: 520, y: 300, size: 150 },
    { kw: "→", at: "B13.mazi", x: 960, y: 320, size: 120, color: A2 },
    { kw: "馬子", sub: "避李虎的諱", at: "B13.mazi", x: 1400, y: 300, size: 150, color: A2 },
    { stamp: "→ 馬桶", at: "B13@馬桶", y: 640, size: 110 } ] },
  { beats: ["B14"], scene: "marketDark", dim: 0.5, items: [
    { stamp: "先想清楚", at: "B14.joke", y: 420, size: 150 } ] },
  { beats: ["B15"], scene: "privy", dim: 0.4, items: [
    { kw: "竹片 → 紙 → 免治馬桶", at: "B15+0.2", y: 330, size: 90 },
    { kw: "按下沖水的那一秒", at: "B15.now", y: 560, size: 80, color: A2 } ] },
  { beats: ["B16"], scene: "study", dim: 0.5, items: [
    { ask: "穿越回漢朝：帶衛生紙，還是帶竹片？", tag: "留言告訴我", at: "B16.ask" },
    { kw: "下期：唐朝晚上出門，要挨打", at: "B16@下一期", y: 760, size: 52, color: A2 } ] },
] });

export const { COLD, TAIL, meta, hits, blur, clips, music, sfx, sections } = E;
export const build = (ctx) => E.build(ctx, import.meta.url);
