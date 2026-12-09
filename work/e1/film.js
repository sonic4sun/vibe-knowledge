// 如果你活在古代 · 第 1 期：古人多久洗一次澡（鏡頭表；組裝邏輯在 ../../shared/ep.js）
import { episode } from "../../shared/ep.js";

const A2 = "#e2b45a", RED = "#d9472b";
const E = episode({ n: 1, title: "古人多久洗一次澡", shots: [
  { beats: ["B01"], scene: "office", dim: 0.25, items: [
    { kw: "固定的假", at: "B01+0.4", y: 300 },
    { stamp: "回家洗頭", at: "B01.hook+1.6", y: 500, size: 130 } ] },
  { beats: ["B02"], scene: "office", pan: [80, -10], dim: 0.45, items: [
    { ask: "換你：幾天才能回家洗澡？", tag: "漢朝 · 衙門", at: "B02.you" } ] },
  { beats: ["B03"], items: [{ series: true, at: "B03+0.05" }] },
  { beats: ["B04"], scene: "gate", dim: 0.35, foot: "《初學記》引漢律：「吏五日得一下沐，言休息以洗沐也」（試片：引文待核對原典）", items: [
    { counter: { label: "回家洗澡的間隔", suffix: " 天", x: 620, y: 360, size: 190 }, keys: [["B04.five", 5]] },
    { quote: "吏五日\n得一下沐", src: "《初學記》引漢律", at: "B04.quote", until: "B04.quote+2.2" },
    { kw: "休沐", at: "B04@休沐", x: 620, y: 640, size: 120, color: A2 } ] },
  { beats: ["B05"], scene: "bath", dim: 0.45, foot: "《說文解字》：沐，濯髮也；浴，灑身也；洗，洒足也；澡，洒手也", items: [
    { kw: "沐", sub: "洗頭", at: "B05.w1", x: 420, y: 330, size: 150 },
    { kw: "浴", sub: "洗身體", at: "B05.w2", x: 780, y: 330, size: 150 },
    { kw: "洗", sub: "洗腳", at: "B05.w3", x: 1140, y: 330, size: 150 },
    { kw: "澡", sub: "洗手", at: "B05.w4", x: 1500, y: 330, size: 150, color: A2 } ] },
  { beats: ["B06"], scene: "bath", pan: [60, 0], dim: 0.3, items: [
    { kw: "挑水 · 燒柴", at: "B06.water", y: 250, size: 96 },
    { kw: "等頭髮乾", at: "B06.hair", y: 430, size: 96, color: A2 },
    { stamp: "一天沒了", at: "B06@一天", y: 620, size: 100 } ] },
  { beats: ["B07"], scene: "court", dim: 0.35, foot: "白居易〈長恨歌〉", items: [
    { quote: "春寒賜浴華清池\n溫泉水滑洗凝脂", src: "白居易〈長恨歌〉", at: "B07.hq", until: "B07.hq+3" },
    { kw: "一盆熱水＝豪華", at: "B07.poor", x: 640, y: 620, size: 80, color: A2 } ] },
  { beats: ["B08"], scene: "study", dim: 0.3, foot: "《禮記·內則》：「五日則燂湯請浴，三日具沐」", items: [
    { quote: "五日則燂湯\n請浴", src: "《禮記·內則》", at: "B08.li", until: "B08.li+2" },
    { stamp: "孝心", at: "B08.li+0.8", x: 640, y: 300, size: 140 },
    { kw: "按一下熱水器", at: "B08@熱水器", x: 640, y: 620, size: 76, color: A2 } ] },
  { beats: ["B09"], scene: "inn", dim: 0.3, foot: "《史記·萬石張叔列傳》：「每五日洗沐歸謁親……身自浣滌」", items: [
    { kw: "石建", sub: "漢朝 · 郎中令", at: "B09+0.2", x: 640, y: 220, size: 120 },
    { stamp: "親手洗夜壺", at: "B09.shijian", x: 640, y: 470, size: 100 },
    { kw: "不敢讓爸爸知道", at: "B09.secret", x: 640, y: 700, size: 64, color: A2 } ] },
  { beats: ["B10"], scene: "crowd", dim: 0.4, foot: "唐代旬假；「上澣、中澣、下澣」之說見《問奇類林》等後世記載", items: [
    { counter: { label: "唐朝的旬假", suffix: " 天一休", y: 300, size: 170 }, keys: [["B10.tang", 10]] },
    { kw: "上澣 · 中澣 · 下澣", at: "B10.huan", y: 560, size: 84, color: A2 },
    { kw: "＝ 上旬 · 中旬 · 下旬", at: "B10@上旬", y: 720, size: 60 } ] },
  { beats: ["B11"], scene: "gate", pan: [60, -10], dim: 0.4, foot: "唐代節假天數為後人統計（二手資料，待核對）", items: [
    { kw: "過年 · 冬至 · 寒食 · 中秋", at: "B11.fest", y: 230, size: 64 },
    { counter: { label: "唐朝官員一年的假（有人算過）", suffix: "+ 天", y: 450, size: 190 }, keys: [["B11.fest+0.6", 0], ["B11@一百", 100]] } ] },
  { beats: ["B12"], scene: "bath", dim: 0.45, items: [
    { kw: "澡豆", sub: "豆粉 ＋ 香料 ＝ 古代沐浴乳", at: "B12.zaodou", y: 320, size: 160, color: A2 },
    { stamp: "長得像吃的", at: "B12@太像", y: 620, size: 90 } ] },
  { beats: ["B13"], scene: "hall", dim: 0.35, foot: "《世說新語·紕漏》王敦初尚主", items: [
    { kw: "王敦", sub: "剛娶了公主", at: "B13+0.2", y: 200, size: 110 },
    { stamp: "一口喝了", at: "B13.eat", y: 470, size: 120 },
    { kw: "婢女全都在笑", at: "B13.laugh", y: 700, size: 70, color: A2 } ] },
  { beats: ["B14"], scene: "crowd", pan: [-60, 0], dim: 0.4, foot: "吳自牧《夢粱錄》：浴堂謂之「香水行」", items: [
    { kw: "香水行", sub: "宋朝杭州 · 收錢的公共澡堂", at: "B14.song", y: 330, size: 160, color: A2 } ] },
  { beats: ["B15"], scene: "bath", dim: 0.45, items: [
    { kw: "五天 → 十天 → 每天", at: "B15+0.2", y: 330, size: 96 },
    { stamp: "假還是不夠", at: "B15.now", y: 560, size: 110 } ] },
  { beats: ["B16"], scene: "study", dim: 0.5, items: [
    { ask: "一週只能洗一次澡，你選哪天？", tag: "留言告訴我", at: "B16.ask" },
    { kw: "下期：上完廁所，用什麼擦？", at: "B16@下一期", y: 760, size: 52, color: A2 } ] },
] });

export const { COLD, TAIL, meta, hits, blur, clips, music, sfx, sections } = E;
export const build = (ctx) => E.build(ctx, import.meta.url);
