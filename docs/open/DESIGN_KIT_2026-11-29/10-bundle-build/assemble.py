import json, re, sys
S, REPO, OLD = sys.argv[1], sys.argv[2], sys.argv[3]
cms = REPO + "/packages/cms-ui/src"
def rd(p): return open(p, encoding="utf-8").read()
def noimp(t): return re.sub(r'^@import[^\n]*\n', '', t, flags=re.M)
def sec(title, body): return f"\n\n/* ━━━━ {title} ━━━━ */\n" + body.strip() + "\n"
tmpl = ["event","announcement","note","service","artwork","series","essay","feature","document","gazette","profile"]
fan = rd(REPO + "/apps/development/src/ideas/forum-surface-fan/forum-surface-fan.css").split("\n")
fan_i = next(i for i,l in enumerate(fan) if "---- SurfaceFan" in l)
parts = [
 "/* EAC Surface UI stylesheet, assembled 2026-11-30 for the design-system bundle. In production order:\n"
 "   1. packages/cms-ui/src/surface/surface.css (the shared surface system) and its bridge to the su-* roles;\n"
 "   2. the offer kit as the repo has it (look.css, offer.css and its layers, templates/shell.css, body.css and the\n"
 "      eleven template sheets), with a bridge from --os-* to su-*;\n"
 "   3. the design system's own layer (2026-11-29: the kit renamed onto su-*, the theme values, faces, Bon cards,\n"
 "      added components, Tsakli texture), which wins where both style the same thing;\n"
 "   4. SurfaceFan (apps/development, 2026-11-27) and the 2026-11-30 additions (static popup, kinds specimen). */",
 sec("1. surface.css (packages/cms-ui/src/surface)", noimp(rd(cms + "/surface/surface.css"))),
 sec("1b. bridge: surface inputs from su-*", rd(S + "/css/bridge-sf.css")),
 sec("2. look.css (packages/cms-ui/src/offer-surface)", noimp(rd(cms + "/offer-surface/look.css"))),
 sec("2b. bridge: --os-* from su-*", rd(S + "/css/bridge-os.css")),
 sec("2c. offer.css", noimp(rd(cms + "/offer-surface/offer.css"))),
]
for f in ["layers-read","layers-series","layers-people","layers-join"]:
  parts.append(sec(f"2d. {f}.css", noimp(rd(cms + f"/offer-surface/{f}.css"))))
parts.append(sec("2e. templates/body.css", noimp(rd(cms + "/offer-surface/templates/body.css"))))
parts.append(sec("2f. templates/shell.css", noimp(rd(cms + "/offer-surface/templates/shell.css"))))
for t in tmpl:
  parts.append(sec(f"2g. templates/{t}.css", noimp(rd(cms + f"/offer-surface/templates/{t}.css"))))
parts.append(sec("3. design-system layer (bundle.css of 2026-11-29)", rd(OLD + "/bundle.css")))
parts.append(sec("4. SurfaceFan (apps/development/src/ideas/forum-surface-fan/forum-surface-fan.css, SurfaceFan section)", "\n".join(fan[fan_i+1:])))
parts.append(sec("4b. additions 2026-11-30", rd(S + "/css/additions.css")))
css = "".join(parts)
assert "</style" not in css.lower(), "</style in css"
open(S + "/out/bundle.css", "w", encoding="utf-8").write(css)

comps = ["SurfaceStack","OfferFrame","Face","WritingStage","TemplateShell","OnNowCard","ProfileHead","SurfaceIcon","BonCards","PayBox","TextPage","Warning","Poll","Replies","Settings",
         "SurfacePopup","SurfaceCard","SurfaceStage","SurfaceKinds","SurfaceFan",
         "EventPage","AnnouncementPage","NotePage","ServicePage","ArtworkPage","SeriesPage","EssayPage","FeaturePage","DocumentPage","GazettePage","ProfilePage"]
head = "/* @ds-bundle: " + json.dumps({"format":4,"namespace":"EACSurfaceUI","components":[{"name":c} for c in comps]}, separators=(",",":")) + " */\n"
head += ("/* EAC Surface UI, built 2026-11-30 with esbuild from the EAC repo (work/2026-11-27, uncommitted tree):\n"
         "   the hand-written composition kit of 2026-11-29 plus real components compiled from packages/cms-ui\n"
         "   (offer-surface templates and layers, surface SurfaceShell/SurfaceCard/SurfaceStage) and apps/development\n"
         "   (SurfaceFan), each wrapped to render with sample data. Reads window.React and window.ReactDOM (18). */\n")
body = rd(S + "/out/bundle.body.js")
body = body.replace("</script", "<\\/script").replace("<!--", "\\x3C!--")
js = head + body
assert "</script" not in js and "<!--" not in js
open(S + "/out/bundle.js", "w", encoding="utf-8").write(js)
print("css", len(css), "js", len(js))
