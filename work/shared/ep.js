// 「如果你活在古代」系列：用一份鏡頭表（資料）組出整集 film.js。
// film.js 只要寫：export const { COLD, TAIL, meta, hits, blur, clips, music, sfx, sections, build } = episode({ n, title, shots: [...] })
// 鏡頭：{ beats: ["B03", "B04"], scene: "gate", pan: [-60, 0], zoom: [1, 1.08], dim: 0.35, foot: "出處", items: [...] }
//   beats 第一個的開頭 → 最後一個的結尾（下一拍開頭）；最後一個鏡頭延到片尾。
// 項目（at / out 都寫旁白位置，如 "B03.c1"、"B03@銀膏"、"B03+1.2"；out 省略 = 鏡頭結束前 0.3 秒）：
//   { kw: "四公斤", at, x, y, size, color, sub }          關鍵詞（≤8 字）
//   { stamp: "蟲的錯", at, x, y, size }                   朱紅印章（自動配「啪」）
//   { counter: { label, suffix, x, y, size }, keys: [["B04.a", 0], ["B04.b", 1000]] }
//   { quote: "五日\n一下沐", src: "《初學記》引漢律", at, until, x, y, size }   直排古文逐字顯出
//   { ask: "換你：……", tag, at }                         大問題卡
//   { choices: [["熏蟲", "副標", "#色", "B03.c1"], …], y, pulse: "B03@你選" }
//   { series: true, at }                                  系列片頭卡（自動配鐘聲）
//   { chapter: [n, "章名", "EN"], at }                    左上章節籤
//   { cut: { lines, labels, x, y, w, h }, at }            線稿示意圖
import { clamp, el, css, spring } from "../cine/engine/util.js";
import { TH, bg, layers, keyword, counter, foot, foots, seriesCard, vquote, ask, stamp, cutaway, chapter } from "../cine/engine/know.js";
import { SCENES } from "./tang.js";

const TM = TH.gufeng;

export function episode({ n, title, shots: spec, series = "如果你活在古代" }) {
  const P = (f, base) => decodeURIComponent(new URL(`./assets/${f}`, base).pathname).slice(1);
  const out = { COLD: 0, TAIL: 3, meta: { title, n }, hits: [], blur: [], clips: [], music: [], sfx: [], sections: [] };
  out.build = async function build(ctx, base) {
    const N = ctx.narr, T = (s) => (typeof s === "number" ? s : N.t(s)), END = N.total, TAIL = out.TAIL;
    out.music.push({ src: P("audio/bgm.wav", base), from: 0, at: 0, dur: END + TAIL, gain_curve: [[0, -11], [END, -11], [END + TAIL, -8]], fade_in: 0.3, fade_out: 1.8 });
    out.sections.push({ t: 0, t_to: END + TAIL, level: 0 });
    const shots = [];
    spec.forEach((sh, si) => {
      const from = si === 0 ? 0 : T(sh.beats[0]);
      const last = si === spec.length - 1;
      const to = last ? END + 0.3 : T(spec[si + 1].beats[0]);
      const defOut = to - 0.3;
      const pan = sh.pan || (si % 2 ? [70, -6] : [-70, -6]), zoom = sh.zoom || [1.02, 1.09];
      const items = (sh.items || []).map((it) => ({ ...it, _at: T(it.at ?? sh.beats[0]), _out: it.out != null ? T(it.out) : defOut }));
      for (const it of items) { if (it.stamp) out.sfx.push({ t: it._at, type: "slam" }); if (it.series) out.sfx.push({ t: it._at, type: "chime" }); }
      shots.push({ from, to,
        build(root) {
          const s = el(root, "shot"), u = { s };
          u.L = sh.scene ? layers(s, SCENES[sh.scene]()) : null;
          u.dim = sh.dim ? el(s, "abs", `left:0;top:0;width:1920px;height:1080px;background:rgba(10,6,4,${sh.dim});`) : null;
          u.f = sh.foot ? foot(s) : null;
          u.items = items.map((it) => {
            if (it.kw) return keyword(s, it.kw, { x: it.x ?? 960, y: it.y ?? 400, size: it.size ?? 110, color: it.color ?? TM.ink, sub: it.sub ?? "", subColor: TM.dim, align: it.align ?? "center" });
            if (it.stamp) return stamp(s, it.stamp, { x: it.x ?? 960, y: it.y ?? 360, size: it.size ?? 120 });
            if (it.counter) return counter(s, { color: TM.accent2, labelColor: TM.dim, x: 960, y: 420, size: 160, ...it.counter });
            if (it.quote) return vquote(s, { text: it.quote, src: it.src ?? "", x: it.x ?? 1450, y: it.y ?? 170, size: it.size ?? 50 });
            if (it.ask) return ask(s, it.ask, { tag: it.tag ?? "", accent: TM.accent2, color: TM.ink, y: it.y ?? 360 });
            if (it.series) return seriesCard(s, { series, ep: n, title, theme: TM });
            if (it.chapter) return chapter(s, { n: it.chapter[0], cn: it.chapter[1], en: it.chapter[2] ?? "", theme: TM });
            if (it.cut) return cutaway(s, it.cut);
            if (it.choices) {
              const W = it.w ?? 400, G = 70, x0 = 960 - (it.choices.length * W + (it.choices.length - 1) * G) / 2;
              return { bs: it.choices.map(([main, sub, c], i) => el(s, "abs", `left:${x0 + i * (W + G)}px;top:${it.y ?? 520}px;width:${W}px;height:180px;border-radius:22px;background:${c};box-shadow:0 20px 60px rgba(0,0,0,0.5), inset 0 -6px 0 rgba(0,0,0,0.25);display:flex;flex-direction:column;align-items:center;justify-content:center;`,
                `<div class="cn" style="font-size:68px;font-weight:900;color:#fff;letter-spacing:8px">${main}</div><div class="cn" style="font-size:26px;color:rgba(255,255,255,0.85);margin-top:6px">${sub}</div>`)) };
            }
            return null;
          });
          return u;
        },
        render(t, u) {
          bg(ctx, TM, { vig: 0.6 });
          if (u.L) u.L.update(t, from, to, { pan, zoom, fi: si === 0 ? 0.3 : 0.35, fo: last ? 0.6 : 0.3 });
          if (u.dim) css(u.dim, { opacity: String(clamp((t - from) / 0.35) * (1 - clamp((t - to + 0.3) / 0.3))) });
          if (u.f) foots(u.f, t, [[from, to, sh.foot]]);
          items.forEach((it, i) => {
            const c = u.items[i]; if (!c) return;
            if (it.counter) return c.update(t, it.keys.map(([a, v]) => [T(a), v]), { out: it._out });
            if (it.quote) return c.update(t, it._at, T(it.until ?? it._at + 2.5), it._out);
            if (it.choices) {
              const pu = it.pulse ? T(it.pulse) : Infinity;
              c.bs.forEach((b, j) => {
                const at = T(it.choices[j][3]), k = clamp(spring(t - at, 2.4, 0.5)), ko = clamp((t - it._out) / 0.25);
                const p = t >= pu ? 1 + 0.04 * Math.sin((t - pu) * 9 + j * 1.2) : 1;
                css(b, { opacity: String(k * (1 - ko)), visibility: t >= at ? "visible" : "hidden", transform: `translateY(${((1 - k) * 50).toFixed(1)}px) scale(${p.toFixed(3)})` });
              });
              return;
            }
            c.update(t, it._at, it._out);
          });
        } });
    });
    shots.push({ from: END, to: END + TAIL,
      build(root) { const s = el(root, "shot"); return { s, k: keyword(s, title, { y: 420, size: 84, color: TM.ink, sub: `${series} · 第 ${n} 期`, subColor: TM.dim }) }; },
      render(t, u) { bg(ctx, TM); u.k.update(t, END + 0.15); } });
    return shots;
  };
  return out;
}
