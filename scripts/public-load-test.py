"""Bounded read-only public baseline. Does not establish commerce readiness."""
import argparse,concurrent.futures,json,time,urllib.request
p=argparse.ArgumentParser();p.add_argument('--base',default='http://localhost:8080');p.add_argument('--concurrency',type=int,default=5);p.add_argument('--requests',type=int,default=30);a=p.parse_args()
paths=['/','/shop','/category/clothing','/category/jewellery','/search?q=saree']
def run(i):
 t=time.perf_counter()
 try:
  with urllib.request.urlopen(a.base.rstrip('/')+paths[i%len(paths)],timeout=30) as r: r.read();status=r.status
 except Exception:status=0
 return {'ms':round((time.perf_counter()-t)*1000,2),'status':status}
with concurrent.futures.ThreadPoolExecutor(max_workers=max(1,min(a.concurrency,10))) as pool:results=list(pool.map(run,range(max(1,min(a.requests,100)))))
x=sorted(r['ms'] for r in results)
print(json.dumps({'scope':'public HTTP only','requests':len(x),'concurrency':min(a.concurrency,10),'errors':sum(r['status']!=200 for r in results),'p50_ms':x[int((len(x)-1)*.5)],'p95_ms':x[int((len(x)-1)*.95)],'max_ms':x[-1]},indent=2))
