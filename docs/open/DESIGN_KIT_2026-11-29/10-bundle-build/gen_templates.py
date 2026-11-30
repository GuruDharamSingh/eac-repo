import json, sys, os
S = sys.argv[1]; P = S + "/project/components"
d = json.load(open(S + "/out/metas.json"))
info = {t["id"]: t for t in d["TEMPLATES"]}
NAME = {"event":"EventPage","announcement":"AnnouncementPage","note":"NotePage","service":"ServicePage","artwork":"ArtworkPage","series":"SeriesPage","essay":"EssayPage","feature":"FeaturePage","document":"DocumentPage","gazette":"GazettePage","profile":"ProfilePage"}
for m in d["metas"]:
  tid = m["id"]; comp = NAME[tid]; t = info[tid]
  os.makedirs(f"{P}/{comp}", exist_ok=True)
  L = [f"# {comp}", "",
       f"The {t['name']} offer page (template `{tid}`): {t['blurb'][0].lower() + t['blurb'][1:]} It is the real `{m['component']}` compiled from `{m['files']['tsx']}`, drawn with its sample site and its live layer flows.", "",
       "## When to use", "",
       f"For an org site's single-offer page whose featured offer is of kind {' or '.join('`'+k+'`' for k in t['kinds'])}. One template per page; the site picks it in its look. Every template sits in the same frame: top bar, the template's main, the Also offered gateway.", "",
       "## What the consumer provides", "",
       f"Nothing, to draw the sample. To show your own content, pass `data` (start from `EACSurfaceUI.sampleData('{tid}')` and change fields) or `edit` (a function that changes the sample in place). `look` picks the font template (`font`: elemental, para, gazette, quiet, marquee, ledger, rite), the icon set (`icons`), the phone head mark (`mark`), `tint` and the phone `sheet`. `ended: true` moves the sample's dates into the past.", "",
       "Fields it reads (required first):", ""]
  for r in m["reads"]:
    L.append(f"- `{r['path']}`" + (" (required)" if r.get("required") else "") + (f": {r['note']}" if r.get("note") else ""))
  L += ["", "## What a visitor can do", "", "| Control | Opens |", "|---|---|"]
  for a in m["actions"]:
    L.append(f"| {a['control']} | `{a['opens']}` |")
  if m.get("patterns"):
    L += ["", "## Patterns inside it", ""]
    for p in m["patterns"]:
      L.append(f"- **{p['name']}** (`.{p['rootClass']}`{', shared' if p.get('shared') else ''}): {p['use']}")
  if m.get("adapted"):
    L += ["", "## Where it departs from the design packet", ""] + [f"- {x}" for x in m["adapted"]]
  L += ["", "## In the bundle", "",
        f"`EACSurfaceUI.{comp}` = `EACSurfaceUI.OfferPage` with `template: '{tid}'`; props `data`, `edit`, `look`, `ended`. It renders its own `.eac-offer.osf-root` scope, so do not wrap it in one. Buttons open the real layers in a real `<dialog>` (RSVP, pay, follow, join, profile); nothing is sent anywhere. Source: `{m['files']['tsx']}`, `{m['files']['css']}`; live in the development app at `{m['files']['route']}`.", ""]
  open(f"{P}/{comp}/README.md", "w").write("\n".join(L))
  open(f"{P}/{comp}/preview.html", "w").write(f"""<!-- @dsCard group="Templates" height=980 width=1280 subtitle="{t['name']}: {t['blurb'].replace('"', "'")}" -->
<!doctype html>
<html><head><meta charset="utf-8"><style>html,body{{margin:0;background:var(--su-canvas)}}</style></head>
<body>
<div id="root"></div>
<script>
var U = window.EACSurfaceUI, h = React.createElement;
ReactDOM.createRoot(document.getElementById('root')).render(h(U.{comp}));
</script>
</body></html>
""")
print("ok", len(d["metas"]))
