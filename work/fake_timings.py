# 由 narration.json 估一份 timings.json（只給雲端預覽排版用；正式時間以 PC 配音後的為準）
# 用法：python3 fake_timings.py <narration.json> <out timings.json> [字/秒]
import json, re, sys
CUE = re.compile(r"\[\[([a-z][a-z0-9_-]*)\]\]")
PUNCT = set("，。！？；：、,.!?;:（）()「」『』“”\"'《》…—- 　〈〉")
src, out = sys.argv[1], sys.argv[2]
rate = float(sys.argv[3]) if len(sys.argv) > 3 else 5.2
d = json.load(open(src, encoding="utf-8"))
t, beats = 0.4, {}
for b in d["beats"]:
    raw = b["narration"]; text, cues, pos = "", {}, 0
    for m in CUE.finditer(raw):
        text += raw[pos:m.start()]; cues[m.group(1)] = len(text); pos = m.end()
    text += raw[pos:]
    chars, x = [], t
    for ch in text:
        chars.append(round(x, 2))
        x += 0 if ch in PUNCT else 1 / rate
        if ch in "，。？！：；": x += 0.18
    end = round(x, 2)
    beats[b["id"]] = {"text": text, "start": round(t, 2), "end": end, "cues": {k: chars[min(i, len(chars) - 1)] for k, i in cues.items()}, "chars": chars,
                      "words": [], "duration": round(end - t, 2)}
    t = end + 0.3
json.dump({"total": round(t - 0.3 + 0.4, 2), "beats": beats}, open(out, "w", encoding="utf-8"), ensure_ascii=False)
print(f"{len(beats)} beats, total {t:.1f}s")
