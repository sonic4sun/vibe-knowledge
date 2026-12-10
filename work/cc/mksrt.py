import json, sys, textwrap
OFF = float(sys.argv[2]) if len(sys.argv) > 2 else 3.0
def ts(t):
    t = max(0, t); ms = int(round(t*1000)); h, ms = divmod(ms, 3600000); m, ms = divmod(ms, 60000); s, ms = divmod(ms, 1000)
    return f"{h:02}:{m:02}:{s:02},{ms:03}"
def wrap(s):
    if len(s) <= 42: return s
    best = None
    for i, c in enumerate(s):
        if c == " ":
            a, b = s[:i], s[i+1:]
            sc = max(len(a), len(b)) - (10 if a[-1] in ",:;—.?!" else 0)
            if max(len(a), len(b)) > 44: sc += 100
            if best is None or sc < best[0]: best = (sc, a + "\n" + b)
    return best[1]
ep = int(sys.argv[1]); D = "/tmp/claude-0/s/620237130685/scratchpad/cc/"
zh = {l["id"]: l for l in json.load(open(f"{D}e{ep}_zh.json"))["lines"]}
en = dict(l.rstrip("\n").split("\t", 1) for l in open(f"{D}e{ep}_en.tsv", encoding="utf-8") if l.strip())
missing = set(zh) - set(en); extra = set(en) - set(zh)
assert not missing and not extra, (missing, extra)
ev = []; warn = []
for i, l in zh.items():
    parts = [p.strip() for p in en[i].split("|")]
    tot = sum(len(p) for p in parts); t = l["start"]; dur = l["end"] - l["start"]
    for p in parts:
        d = dur * len(p) / tot; ev.append((t, t + d - 0.02, p)); t += d
        if len(p) / max(d, .1) > 21 or max(len(x) for x in wrap(p).split("\n")) > 46: warn.append(f"{i} {len(p)/d:.0f}cps {d:.1f}s {p}")
m = []
for e in ev:
    if m and (e[1] - e[0] < 0.8 or m[-1][1] - m[-1][0] < 0.8) and len(m[-1][2]) + len(e[2]) < 80 and e[0] - m[-1][1] < 0.3:
        m[-1] = (m[-1][0], e[1], m[-1][2] + " " + e[2])
    else: m.append(e)
ev = m
with open(f"{D}e{ep}_en.srt", "w", encoding="utf-8") as f:
    for k, (a, b, p) in enumerate(ev, 1): f.write(f"{k}\n{ts(a+OFF)} --> {ts(b+OFF)}\n{wrap(p)}\n\n")
print(ep, len(ev), "events"); print("\n".join(warn))
