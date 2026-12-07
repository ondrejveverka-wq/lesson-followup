import json, http.server, re, time, random
def it(q, o=None, a=None, h="", e="", s=""):
    return {"question":q,"options":o or [],"answers":a or [],"hint":h,"explain":e,"sign":s}
def act(t, items, lvl="A1"):
    return {"type":t,"level":lvl,"title":f"Test {t}","description":"d","instructions":"Do it.","items":items,"rule_en":["Rule line"],"rule_cz":["Pravidlo"],"speaking_question":"Where are you now?"}
N=12
CASES={
 1: lambda: act("circle",[it(f"I {{am|be|is}} at gate {i}.") for i in range(N)]),
 2: lambda: act("quiz",[it(f"She ___ at dock {i}.",["is","are","be"][::1 if i%2 else -1],["is"],e="she → is") for i in range(N)]),
 3: lambda: act("gap",[it(f"We ___ in hall {i}.",a=["are","'re"],h="be") for i in range(N)]),
 4: lambda: act("write",[it(f"you / at depot {i}",a=[f"Are you at depot {i}?"],s="?") for i in range(N)],"A2"),
 5: lambda: act("circle",[it("I {am|be} here.") for i in range(3)]),          # too few -> no exercise
 6: "BADJSON",
 7: "REFUSAL",
 8: "HTTP500",
 9: "SLOW",
 10: lambda: act("gap",[it(f"<img src=x onerror=alert(1)> We ___ ok {i}.",a=["<b>are</b>"],h="<script>x</script>") for i in range(N)]),
 11: lambda: act("quiz",[it(f"He ___ here {i}.",["is","be"],["am"] if i<4 else ["is"]) for i in range(N)]),   # 4 bad items dropped
 12: lambda: act("circle",[it(f"Já {{jsem|je}} tady, I {{am|is}} here {i}.") for i in range(N)]),   # two groups -> dropped -> none
 13: lambda: act("gap",[it(f"Žluťoučký kůň ___ {i} – “quotes”.",a=["is"],h="být") for i in range(N)]),
 14: lambda: act("circle",[it(f"They {{are|is}} in bay {i}.") for i in range(25)],"B1"),   # capped at 15
 15: lambda: dict(act("quiz",[it(f"X ___ {i}.",["a","b","c"],["b"]) for i in range(N)]), type="match"),  # unknown type -> schema fail
}
class H(http.server.BaseHTTPRequestHandler):
    def log_message(self,*a): pass
    def do_POST(self):
        n=int(self.headers['Content-Length']); body=json.loads(self.rfile.read(n))
        m=re.search(r"CASE(\d+)", body["messages"][0]["content"]); c=CASES.get(int(m.group(1)) if m else 1)
        if c=="HTTP500":
            b=b'{"type":"error","error":{"type":"api_error","message":"boom"}}'; self.send_response(500); self.send_header('Content-Type','application/json'); self.send_header('Content-Length',str(len(b))); self.end_headers(); self.wfile.write(b); return
        if c=="SLOW": time.sleep(8); out=CASES[1]()
        elif c=="BADJSON": out=None
        elif c=="REFUSAL": out="REF"
        else: out=c()
        text = '{"type": "circle", "items": [' if out is None else ("" if out=="REF" else json.dumps(out, ensure_ascii=False))
        r={"id":"msg_1","type":"message","role":"assistant","model":body["model"],"content":[{"type":"text","text":text}],"stop_reason":"refusal" if out=="REF" else "end_turn","stop_sequence":None,"usage":{"input_tokens":10,"output_tokens":10}}
        b=json.dumps(r).encode(); self.send_response(200); self.send_header('Content-Type','application/json'); self.send_header('Content-Length',str(len(b))); self.end_headers(); self.wfile.write(b)
http.server.ThreadingHTTPServer(('127.0.0.1',8799),H).serve_forever()
