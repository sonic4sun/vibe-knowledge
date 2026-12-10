# timings.json + 英文翻譯 tsv → 英文 .srt（整體往後 OFF 秒，給片頭海報）
# 用法：python cc_build.py <timings.json> <eN_en.tsv> <out.srt> [OFF=3.0]
import json, re, sys
P = "，。；：！？、,.;:!?"; END = "。！？!?"

def chars_of(b):
    if b.get("chars"): return b["chars"]
    txt = b["text"]; n = len(txt); st = [None] * n
    for w in b["words"]:
        for i in range(w["i0"], min(w["i1"], n)): st[i] = w["start"]
    nxt = b["end"]
    for i in range(n - 1, -1, -1):
        if st[i] is None: st[i] = nxt
        else: nxt = st[i]
    return st

def lines(t):
    out = []
    for bid, b in t["beats"].items():
        txt = b["text"]; ch = chars_of(b); s0 = 0; sents = []
        for i in range(len(txt) + 1):
            if i == len(txt) or txt[i] in END:
                if re.search(r"\w", txt[s0:i + 1]): sents.append((s0, min(i + 1, len(txt))))
                s0 = i + 1
        for k, (a, z) in enumerate(sents):
            while a < len(txt) and txt[a] in P + "」』 ": a += 1
            end = ch[sents[k + 1][0]] - 0.04 if k + 1 < len(sents) else b["end"] + 0.11
            out.append({"id": f"{bid}.{k + 1}", "zh": txt[a:z], "start": round(ch[a] - 0.05, 2), "end": round(end, 2)})
    return out

def ts(t):
    ms = int(round(max(0, t) * 1000)); h, ms = divmod(ms, 3600000); m, ms = divmod(ms, 60000); s, ms = divmod(ms, 1000)
    return f"{h:02}:{m:02}:{s:02},{ms:03}"

def wrap(s):
    if len(s) <= 42: return s
    best = None
    for i, c in enumerate(s):
        if c == " ":
            a, b = s[:i], s[i + 1:]
            sc = max(len(a), len(b)) - (10 if a[-1] in ",:;—.?!" else 0) + (100 if max(len(a), len(b)) > 44 else 0)
            if best is None or sc < best[0]: best = (sc, a + "\n" + b)
    return best[1]

def build(tpath, tsv, out, off=3.0):
    zh = {l["id"]: l for l in lines(json.load(open(tpath, encoding="utf-8")))}
    en = dict(l.rstrip("\n").split("\t", 1) for l in open(tsv, encoding="utf-8") if l.strip())
    miss, extra = set(zh) - set(en), set(en) - set(zh)
    if miss or extra: raise SystemExit(f"句子對不上 missing={sorted(miss)} extra={sorted(extra)}")
    ev = []; warn = []
    for i, l in zh.items():
        parts = [p.strip() for p in en[i].split("|")]
        tot = sum(len(p) for p in parts); t = l["start"]; dur = l["end"] - l["start"]
        if dur < 0.3: warn.append(f"{i} 只有 {dur:.2f}s（配音可能被截斷）")
        for p in parts:
            d = dur * len(p) / tot; ev.append((t, t + d - 0.02, p)); t += d
    m = []
    for e in ev:
        if m and (e[1] - e[0] < 0.8 or m[-1][1] - m[-1][0] < 0.8) and len(m[-1][2]) + len(e[2]) < 80 and e[0] - m[-1][1] < 0.3:
            m[-1] = (m[-1][0], e[1], m[-1][2] + " " + e[2])
        else: m.append(e)
    with open(out, "w", encoding="utf-8") as f:
        for k, (a, b, p) in enumerate(m, 1): f.write(f"{k}\n{ts(a + off)} --> {ts(b + off)}\n{wrap(p)}\n\n")
    return len(m), warn

if __name__ == "__main__":
    n, warn = build(sys.argv[1], sys.argv[2], sys.argv[3], float(sys.argv[4]) if len(sys.argv) > 4 else 3.0)
    print(n, "events"); print("\n".join(warn))
