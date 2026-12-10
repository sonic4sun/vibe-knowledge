# 把 timings.json 切成「一句一條」：同 narr.js 的斷句邏輯，再把小段合併到句號為止
import json, re, sys
P = "，。；：！？、,.;:!?"
END = "。！？!?"
def chars_of(b):
    txt = b["text"]; n = len(txt); st = [None]*n
    for w in b["words"]:
        for i in range(w["i0"], min(w["i1"], n)): st[i] = w["start"]
    nxt = b["end"]
    for i in range(n-1, -1, -1):
        if st[i] is None: st[i] = nxt
        else: nxt = st[i]
    return st
def run(ep):
    t = json.load(open(f"/home/user/vk-work/work/e{ep}/timings.json"))
    out = []
    for bid, b in t["beats"].items():
        txt = b["text"]; ch = chars_of(b)
        # sentences
        s0 = 0
        sents = []
        for i in range(len(txt)+1):
            if i == len(txt) or txt[i] in END:
                seg = txt[s0:i+1].strip()
                if re.search(r"\w", seg): sents.append((s0, min(i+1, len(txt))))
                s0 = i+1
        for k, (a, z) in enumerate(sents):
            while a < len(txt) and txt[a] in P + "」』 ": a += 1
            start = ch[a]
            end = ch[sents[k+1][0]] - 0.04 if k+1 < len(sents) else b["end"] + 0.11
            out.append({"id": f"{bid}.{k+1}", "zh": txt[a:z], "start": round(start - 0.05, 2), "end": round(end, 2)})
    return out, t["total"]
if __name__ == "__main__":
    for ep in sys.argv[1:]:
        o, tot = run(int(ep))
        json.dump({"total": tot, "lines": o}, open(f"/tmp/claude-0/s/620237130685/scratchpad/cc/e{ep}_zh.json", "w"), ensure_ascii=False, indent=0)
        print(ep, len(o), tot)
