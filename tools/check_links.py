#!/usr/bin/env python3
"""Check authored documentation/source links. Explicit network check; not part of the offline build."""
import concurrent.futures,json,pathlib,re,urllib.request,urllib.error
ROOT=pathlib.Path(__file__).resolve().parent.parent
urls={u for r in json.loads((ROOT/'docs/sources.json').read_text()) for u in r['sources']}
urls.update(r['source'] for r in json.loads((ROOT/'docs/action-pins.json').read_text()).values())
for folder in [ROOT,ROOT/'docs',ROOT/'samples',ROOT/'samples/codepipeline']:
 for p in folder.glob('*.md'):
  urls.update(re.findall(r'\]\((https?://[^)\s]+)\)',p.read_text()))
urls={u for u in urls if not u.startswith(("http://localhost", "http://127.0.0.1"))}
def check(url):
 try:
  req=urllib.request.Request(url,headers={'User-Agent':'AWSBlueprint-LinkCheck/1.0'},method='GET')
  with urllib.request.urlopen(req,timeout=20) as r:
   # AWS documentation can redirect a removed page to its guide root with HTTP 200.
   final=r.url;r.read(1024)
  suspicious='/latest/' in url and url.endswith('.html') and not final.endswith('.html')
  return dict(url=url,status=r.status,final=final,ok=not suspicious)
 except Exception as e:return dict(url=url,ok=False,error=str(e))
with concurrent.futures.ThreadPoolExecutor(max_workers=4) as pool:results=list(pool.map(check,sorted(urls)))
report=dict(checked='2026-12-07',total=len(results),failures=[r for r in results if not r['ok']],results=results)
(ROOT/'docs/link-check.json').write_text(json.dumps(report,indent=2)+'\n')
print(f"Links: {len(results)} checked; {len(report['failures'])} failures.")
for r in report['failures']:print(r)
raise SystemExit(bool(report['failures']))
