import os, re, sys, json
H, S, OLD = sys.argv[1:4]
jobs = []
def page(name, src, theme, which):
  t = open(src).read()
  m = re.search(r'@dsCard[^>]*?width=(\d+)', t); w = int(m.group(1)) if m else 900
  m = re.search(r'@dsCard[^>]*?height=(\d+)', t); hgt = int(m.group(1)) if m else 400
  pre = (f'<link rel="stylesheet" href="../tokens.css"><link rel="stylesheet" href="../{which}/bundle.css">'
         '<script>window.__errs=[];addEventListener("error",function(e){__errs.push(String(e.message))});'
         'var ce=console.error;console.error=function(){__errs.push([].map.call(arguments,String).join(" ").slice(0,300));ce.apply(console,arguments)};</script>'
         f'<script src="../lib/react.js"></script><script src="../lib/react-dom.js"></script><script src="../{which}/bundle.js"></script>')
  t = re.sub(r'<link rel="stylesheet" href="https://fonts[^>]*>', '', t)
  t = t.replace("<head>", "<head>" + pre, 1)
  t = re.sub(r'<html[^>]*>', f'<html data-theme="{theme}">', t, 1)
  fn = f"{name}--{theme}--{which}.html"
  open(f"{H}/pages/{fn}", "w").write(t)
  jobs.append({"file": fn, "w": max(w, 390), "h": hgt})
newc = sorted(d for d in os.listdir(S + "/project/components") if os.path.isdir(f"{S}/project/components/{d}"))
oldc = sorted(d for d in os.listdir(OLD + "/components") if os.path.isfile(f"{OLD}/components/{d}/preview.html"))
for c in newc:
  for th in ["offer", "bon"]:
    page(c, f"{S}/project/components/{c}/preview.html", th, "new")
for c in oldc:
  page(c, f"{OLD}/components/{c}/preview.html", "offer", "old")
  page(c, f"{OLD}/components/{c}/preview.html", "offer", "new")
  page(c, f"{OLD}/components/{c}/preview.html", "bon", "new")
json.dump(jobs, open(H + "/jobs.json", "w"))
print(len(jobs), "pages;", len(newc), "new,", len(oldc), "old")
