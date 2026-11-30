/* The hand-written composition kit (2026-11-29), unchanged apart from returning its object. */
/* EAC Surface UI components, hand-written 2026-11-29 from packages/cms-ui/src/offer-surface (OfferFrame.tsx,
   parts.tsx, page.tsx, layers-read.tsx, templates/shell.tsx, icons.tsx) and packages/cms-ui/src/surface/surface.css
   (.eac-face). They draw the same markup and classes as the kit, styled by bundle.css on the su-* roles, without the
   kit's surface and offer contexts: state lives in each component, actions are plain callbacks. */
export const legacy = (function () {
  "use strict";
  var React = window.React;
  var h = React.createElement;
  var useState = React.useState;

  var SHAPES = {"things":{"evt":{"s":"M3 5.5H17V8.5A1.5 1.5 0 0 0 17 11.5V14.5H3V11.5A1.5 1.5 0 0 0 3 8.5Z M12.5 7.5v1M12.5 9.5v1M12.5 11.5v1"},"svc":{"s":"M3.25 10a6.75 6.75 0 1 0 13.5 0a6.75 6.75 0 1 0 -13.5 0 M10 6v4.25l2.75 2"},"ser":{"s":"M3.25 8.25h9.5v8.5h-9.5Z M5.75 8.25V5.75h9.5v8.5h-2.5 M8.25 5.75V3.25h9.5v8.5h-2.5"},"art":{"s":"M4.25 3.25h11.5v8.5H4.25Z M7.5 11.75 5.5 17.25 M12.5 11.75l2 5.5 M10 11.75v3.5 M6.75 9.25 9 7l1.5 1.5 2.75-2.75"},"wr":{"f":"M8.9 10.25a1.1 1.1 0 1 0 2.2 0a1.1 1.1 0 1 0 -2.2 0","s":"M10 2.75 14.75 8.25 12.25 15.25H7.75L5.25 8.25Z M10 2.75V8.75 M7 17.75h6"},"talk":{"s":"M7.25 6.5V3.25h9.5v7h-2.5 M3.25 6.5h10v7.25H8.25l-3 2.5v-2.5h-2Z"},"pf":{"s":"M6.75 6.75a3.25 3.25 0 1 0 6.5 0a3.25 3.25 0 1 0 -6.5 0 M3.75 17.25c0-3.6 2.8-6 6.25-6s6.25 2.4 6.25 6"},"share":{"s":"M8.25 4.25h-4v11.5h11.5v-4 M11 3.25h5.75V9 M16.75 3.25 9.25 10.75"},"fol":{"s":"M5.25 13.75V9a4.75 4.75 0 0 1 9.5 0v4.75l1.5 1.5H3.75Z M8.25 17.75h3.5"},"done":{"s":"M4.25 10.25 8.25 14.25 15.75 6"}},"marks":{"evt":{"f":"M6.75 10a3.25 3.25 0 1 0 6.5 0a3.25 3.25 0 1 0 -6.5 0","s":"M2.25 10h15.5"},"svc":{"s":"M2.5 10a4.75 4.75 0 1 0 9.5 0a4.75 4.75 0 1 0 -9.5 0 M8 10a4.75 4.75 0 1 0 9.5 0a4.75 4.75 0 1 0 -9.5 0"},"ser":{"f":"M2 10a2 2 0 1 0 4 0a2 2 0 1 0 -4 0 M8 10a2 2 0 1 0 4 0a2 2 0 1 0 -4 0","s":"M14.25 10a1.75 1.75 0 1 0 3.5 0a1.75 1.75 0 1 0 -3.5 0"},"art":{"f":"M7.25 7.25h5.5v5.5h-5.5Z","s":"M3.25 3.25h13.5v13.5H3.25Z"},"wr":{"f":"M11.25 4H9a3.5 3.5 0 0 0 0 7h2.25Z","s":"M11.25 4v13 M14.75 4v13 M11.25 4h5"},"talk":{"f":"M3.75 12a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0 -5 0 M11.25 12a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0 -5 0","s":"M3.75 12c0-3.5 1.5-5.75 4.25-6.75 M11.25 12c0-3.5 1.5-5.75 4.25-6.75"},"pf":{"f":"M7 6.75a3 3 0 1 0 6 0a3 3 0 1 0 -6 0","s":"M4.5 17.25a5.5 5.5 0 0 1 11 0"},"share":{"s":"M5.5 14.5 14.5 5.5 M7.75 5.5h6.75v6.75"},"fol":{"s":"M10 4v12 M4 10h12"},"done":{"s":"M4.25 10.25 8.25 14.25 15.75 6"}},"stamps":{"evt":{"f":"M2.5 2.75h15v2.5h-15Z M3 5.25h5.75c-.4 4.6-2.3 8-5.75 9.75Z M17 5.25h-5.75c.4 4.6 2.3 8 5.75 9.75Z","s":"M2.5 17.25h15"},"svc":{"f":"M3.25 5h13.5v3.25H3.25Z M10.5 10.5h3.75v3.75H10.5Z","s":"M3.25 5h13.5v11.75H3.25Z M7 2.5v3.5M13 2.5v3.5"},"ser":{"s":"M15.75 10a5.75 5.75 0 0 0-10.2-3.65 M5.25 2.75v3.75H9 M4.25 10a5.75 5.75 0 0 0 10.2 3.65 M14.75 17.25V13.5H11"},"art":{"f":"M10 2.75a7.25 7.25 0 1 0 0 14.5c1.25 0 1.7-.85 1.35-1.7-.45-1.05-.1-2.2 1.25-2.2h1.4a3.75 3.75 0 0 0 3.75-3.75c0-3.8-3.4-6.85-7.75-6.85Z M4.95 9.25a1.3 1.3 0 1 0 2.6 0a1.3 1.3 0 1 0 -2.6 0 M7.45 6a1.3 1.3 0 1 0 2.6 0a1.3 1.3 0 1 0 -2.6 0 M11.45 6.25a1.3 1.3 0 1 0 2.6 0a1.3 1.3 0 1 0 -2.6 0","e":true},"wr":{"f":"M2.25 4.75c3-1 5.5-.6 7 .9V17c-1.5-1.4-4-1.8-7-.9Z M17.75 4.75c-3-1-5.5-.6-7 .9V17c1.5-1.4 4-1.8 7-.9Z"},"talk":{"f":"M2.75 3.75h14.5v10H9.25l-4.5 3.5v-3.5h-2Z"},"pf":{"f":"M6.5 6.5a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0 -7 0 M3.25 17.5c0-4 3-6.75 6.75-6.75s6.75 2.75 6.75 6.75Z"},"share":{"f":"M2.25 9.25 17.75 2.25 12.75 17.75 9.75 10.25Z","k":"M9.75 10.25 17.75 2.25"},"fol":{"f":"M4.75 14V9a5.25 5.25 0 0 1 10.5 0v5l1.75 1.75H3Z M8 17h4v1.25H8Z"},"done":{"f":"M2.75 10a7.25 7.25 0 1 0 14.5 0a7.25 7.25 0 1 0 -14.5 0","k":"M6.5 10.25 9 12.75 13.75 7.75"}}};
  /* Added 2026-11-29 (not in the kit): a warning mark, the same in every set. */
  ["things", "marks", "stamps"].forEach(function (k) { SHAPES[k].warn = { s: "M10 3.25 17.25 16.25H2.75Z M10 8v4 M10 13.5v1.25" }; });
  var GLYPHS = { evt: "◆", svc: "◇", ser: "◎", art: "▣", wr: "◉", talk: "☰", pf: "●", warn: "!", share: "↗", fol: "+", done: "✓" };
  /* kind name -> icon key; place and video have no icon of their own in the kit */
  var KIND_ICON = { event: "evt", service: "svc", series: "ser", artwork: "art", writing: "wr", talk: "talk", profile: "pf", share: "share", follow: "fol", done: "done", place: "svc", video: "art", warning: "warn" };
  var ICON_KIND = { evt: "event", svc: "service", ser: "series", art: "artwork", wr: "writing", talk: "talk", pf: "profile", share: "share", fol: "follow", done: "done" };

  function cx() {
    var out = [];
    for (var i = 0; i < arguments.length; i++) if (arguments[i]) out.push(arguments[i]);
    return out.join(" ");
  }
  function kindVar(kind) { return "var(--su-kind-" + (kind || "writing") + ")"; }

  /* ── SurfaceIcon ─────────────────────────────────────────────── */
  function SurfaceIcon(p) {
    var key = p.kind && SHAPES.things[p.kind] ? p.kind : KIND_ICON[p.kind] || "evt";
    var set = p.set || "things";
    var size = p.size || 17;
    if (set === "glyph") {
      return h("span", { "aria-hidden": "true", className: p.className, style: { display: "grid", placeItems: "center", width: size, height: size, lineHeight: 1 } }, GLYPHS[key]);
    }
    var sh = (SHAPES[set] && SHAPES[set][key]) || SHAPES.things[key];
    var kids = [];
    if (sh.f) kids.push(h("path", { key: "f", d: sh.f, fill: "currentColor", fillRule: sh.e ? "evenodd" : "nonzero" }));
    if (sh.s) kids.push(h("path", { key: "s", d: sh.s, fill: "none", stroke: "currentColor", strokeLinejoin: "miter" }));
    if (sh.k) kids.push(h("path", { key: "k", d: sh.k, fill: "none", style: { stroke: "var(--su-surface)" }, strokeWidth: 2 }));
    return h("svg", {
      className: p.className, viewBox: "1.25 1.25 17.5 17.5", width: size, height: size, fill: "none", stroke: "currentColor",
      strokeWidth: set === "stamps" ? 2 : 1.5, strokeLinejoin: "miter", strokeLinecap: "butt", "aria-hidden": "true"
    }, kids);
  }

  /* ── KindBox ─────────────────────────────────────────────────── */
  function KindBox(p) {
    var size = p.size || 30;
    return h("span", { className: cx("osf-kbox", p.className), style: { "--osf-kc": kindVar(p.kind), width: size, height: size } },
      h(SurfaceIcon, { kind: p.icon || p.kind, set: p.set, size: p.iconSize || Math.round(size / 2) }));
  }

  /* ── Button ──────────────────────────────────────────────────── */
  var BTN = { primary: "osf-btn osf-btn-primary", quiet: "osf-btn osf-btn-quiet", head: "osf-hbtn", close: "osf-x", chip: "osf-chip", follow: "osf-follow", tab: "ost-toplink" };
  function Button(p) {
    var v = p.variant || "primary";
    var cls = cx(BTN[v] || BTN.primary, p.on && "is-on", p.active && "is-active", p.className);
    var kids = v === "head" ? [h("span", { key: "i", className: "osf-ha-icon", "aria-hidden": "true" }, p.icon || "↗"), h("span", { key: "t", className: "osf-ha-text" }, (p.icon || "↗") + " " + p.children)]
      : v === "close" ? "✕" : p.children;
    if (p.href && !p.onClick) return h("a", { className: cls, href: p.href, "aria-disabled": p.disabled || undefined, "aria-current": p.active ? "page" : undefined }, kids);
    return h("button", { type: "button", className: cls, disabled: p.disabled, onClick: p.onClick, "aria-label": v === "close" ? "Close" : p.ariaLabel }, kids);
  }

  /* ── Form controls (parts.tsx) ───────────────────────────────── */
  function Field(p) {
    var st = useState(p.defaultValue || "");
    var value = p.value != null ? p.value : st[0];
    var set = function (e) { if (p.onChange) p.onChange(e.target.value); else st[1](e.target.value); };
    return h("label", { className: "osf-field" },
      h("span", { className: "osf-mono-label" }, p.label),
      p.multiline ? h("textarea", { className: "osf-input", rows: 3, value: value, placeholder: p.placeholder, onChange: set })
        : h("input", { className: "osf-input", type: p.type || "text", value: value, placeholder: p.placeholder, onChange: set }));
  }
  function Radio(p) {
    return h("button", { type: "button", role: "radio", "aria-checked": !!p.selected, className: cx("osf-radio", p.selected && "is-on"), onClick: p.onPick },
      h("i", { className: "osf-dot", "aria-hidden": "true" }),
      h("span", { className: "osf-radio-text" }, p.children),
      p.aside ? h("span", { className: "osf-radio-aside" }, p.aside) : null);
  }
  function RadioGroup(p) {
    var st = useState(p.defaultValue || 0);
    var cur = p.value != null ? p.value : st[0];
    return h("div", { className: "osf-group", role: "radiogroup", "aria-label": p.label },
      (p.options || []).map(function (o, i) {
        return h(Radio, { key: i, selected: cur === i, aside: o.aside, onPick: function () { if (p.onChange) p.onChange(i); else st[1](i); } }, o.label);
      }));
  }
  function Check(p) {
    var st = useState(!!p.defaultChecked);
    var on = p.checked != null ? p.checked : st[0];
    return h("label", { className: "osf-check" },
      h("input", { type: "checkbox", checked: on, onChange: function (e) { if (p.onChange) p.onChange(e.target.checked); else st[1](e.target.checked); } }),
      h("span", { className: "osf-box" }, "✓"),
      h("span", null, p.children));
  }
  function Summary(p) {
    return h("div", { className: "osf-summary" },
      (p.rows || []).map(function (r, i) { return h("div", { key: i }, h("span", null, r[0]), h("span", null, r[1])); }),
      p.total ? h("div", { className: "is-total" }, h("span", null, p.total[0]), h("span", null, p.total[1])) : null);
  }
  function Failure(p) {
    if (!p.error) return null;
    return h("p", { className: "osf-error", role: "alert" }, p.error, p.loginHref ? [" ", h("a", { key: "a", href: p.loginHref }, "Sign in")] : null);
  }

  /* ── Record parts ────────────────────────────────────────────── */
  function DateBlock(p) {
    return h("div", { className: "osf-dateblock" },
      h("span", { className: "osf-bigday" }, p.day),
      h("span", { className: "osf-mono-meta" }, p.month, h("br"), p.time),
      p.venue ? h("div", { className: "osf-venue" }, h("span", { className: "osf-venue-name" }, p.venue), p.length ? h("span", { className: "osf-mono-meta" }, p.length) : null) : null);
  }
  function Label(p) { return h("span", { className: cx("osf-label", p.ruled && "is-ruled") }, p.children); }
  function Program(p) {
    return h("div", { className: "osf-prog" }, (p.rows || []).map(function (r, i) {
      return h("div", { key: i, className: "osf-prog-row" }, h("span", { className: "osf-prog-time" }, r[0]), h("span", null, r[1]));
    }));
  }
  function Tags(p) {
    return h("div", { className: "osf-tags" },
      (p.tags || []).map(function (t, i) { return h("span", { key: i, className: "osf-tag" }, t); }),
      p.add ? h("span", { className: "osf-tag is-dashed" }, p.add) : null);
  }
  function Spec(p) {
    return h("div", { className: "osf-spec" }, (p.rows || []).map(function (r, i) {
      return h("div", { key: i, className: "osf-spec-row" }, h("span", { className: "osf-mono-meta" }, r[0]), h("span", null, r[1]));
    }));
  }
  function AttendeeStack(p) {
    var n = Math.min(p.faces || 3, 3), kids = [];
    for (var i = 0; i < n; i++) kids.push(h("i", { key: i, className: "osf-av osf-ph", style: { width: 24, height: 24 } }));
    return h("div", { className: "osf-stack" }, kids, h("span", { className: "osf-stack-n" }, p.label));
  }
  function Prose(p) {
    var paras = String(p.text || "").split(/\n{2,}/);
    return h("div", { className: "osf-prose" }, paras.map(function (t, i) { return h("p", { key: i }, t); }));
  }
  function Standfirst(p) { return h("p", { className: "osf-standfirst", style: { margin: 0 } }, p.children); }
  function Picture(p) {
    return p.src ? h("img", { className: p.className || "osf-poster", src: p.src, alt: p.alt || "" })
      : h("span", { className: cx(p.className || "osf-poster", "osf-ph"), style: { display: "block" } });
  }

  /* ── OfferFrame (OfferFrame.tsx) ─────────────────────────────── */
  function OfferFrame(p) {
    var gk = p.gk || KIND_ICON[p.kind] || "evt";
    var kind = p.kind || ICON_KIND[gk] || "writing";
    var mark = p.mark || "box";
    var thumbOk = !p.noThumb && (p.portrait || !!p.picture);
    var effMark = mark === "thumb" && !thumbOk ? "inline" : mark;
    var pic = function (round) {
      return p.picture ? h("img", { className: cx("osf-pic", round && "is-round"), src: p.picture, alt: "" }) : h("span", { className: cx("osf-pic osf-ph", round && "is-round") });
    };
    var foot = (p.status || p.primary || p.quiet) ? h("footer", { className: "osf-foot" },
      p.status ? h("span", { className: "osf-status" }, p.status) : h("span"),
      h("div", { className: "osf-btns" },
        p.quiet ? h(Button, { variant: "quiet", onClick: p.quiet.onClick, href: p.quiet.href, disabled: p.quiet.disabled }, p.quiet.label) : null,
        p.primary ? h(Button, { variant: "primary", onClick: p.primary.onClick, href: p.primary.href, disabled: p.primary.disabled }, p.primary.label) : null)) : null;
    var layer = h("div", { className: "osf-layer", "data-mark": effMark, "data-portrait": p.portrait ? "" : undefined, style: { "--osf-kc": kindVar(kind) } },
      h("i", { className: "osf-grab", "aria-hidden": "true" }),
      h("header", { className: "osf-head" },
        h("span", { className: "osf-mk osf-mk-box", "aria-hidden": "true" }, p.portrait ? pic(true) : h(SurfaceIcon, { kind: gk, set: p.iconSet, size: 17 })),
        h("span", { className: "osf-mk osf-mk-thumb", "aria-hidden": "true" }, pic(p.portrait),
          p.portrait ? null : h("span", { className: "osf-badge" }, h(SurfaceIcon, { kind: gk, set: p.iconSet, size: 11 }))),
        h("div", { className: "osf-heads" },
          h("div", { className: "osf-kicker" },
            p.crumb ? [h("button", { key: "c", type: "button", className: "osf-crumb", onClick: p.onCrumb }, "‹ " + p.crumb), h("span", { key: "d", "aria-hidden": "true" }, "·")] : null,
            h("span", { className: "osf-kicker-icon", "aria-hidden": "true" }, h(SurfaceIcon, { kind: gk, set: p.iconSet, size: 12 })),
            h("span", null, p.kicker)),
          h("h2", { className: "osf-title" }, p.title)),
        h("div", { className: "osf-ctl" },
          p.headAction ? h(Button, { variant: "head", icon: p.headAction.icon, onClick: p.headAction.onClick, href: p.headAction.href, ariaLabel: p.headAction.label }, p.headAction.label) : null,
          h(Button, { variant: "close", onClick: p.onClose }))),
      h("div", { className: "osf-body" }, p.children),
      foot);
    if (p.framed === false) return p.card ? h("div", { "data-card": p.card, style: { display: "contents" } }, layer) : layer;
    return h("div", { className: "osf-static" }, h("div", { className: "eac-surface-panel", "data-card": p.card || undefined }, layer));
  }

  /* ── SurfaceStack: the stack rule, live (descriptor.ts) ──────── */
  /* layers: [{ ...OfferFrame props, body, next }] — `next` is the index the primary pushes; "done" returns to the first. */
  function SurfaceStack(p) {
    var st = useState([0]);
    var stack = st[0], setStack = st[1];
    var open = useState(p.startOpen !== false), isOpen = open[0], setOpen = open[1];
    var layers = p.layers || [];
    if (!isOpen) {
      return h("div", { style: { display: "grid", placeItems: "center", minHeight: 120 } },
        h(Button, { variant: "primary", onClick: function () { setStack([0]); setOpen(true); } }, p.openLabel || "Open"));
    }
    var top = stack[stack.length - 1], L = layers[top] || {}, below = stack.length > 1 ? layers[stack[stack.length - 2]] : null;
    var primary = L.primary ? {
      label: L.primary.label,
      onClick: function () {
        if (L.next === "done") setStack([stack[0]]);
        else if (L.next != null) setStack(stack.concat([L.next]));
        else setOpen(false);
      }
    } : null;
    var props = {};
    for (var k in L) if (k !== "body" && k !== "next" && k !== "primary") props[k] = L[k];
    props.key = top + ":" + stack.length;
    props.primary = primary;
    props.crumb = below ? below.title : null;
    props.onCrumb = function () { setStack(stack.slice(0, -1)); };
    props.onClose = function () { setOpen(false); };
    return h(OfferFrame, props, L.body);
  }

  /* ── Rows ────────────────────────────────────────────────────── */
  function Row(p) {
    var Tag = p.href ? "a" : "button";
    return h(Tag, { className: "osf-row", href: p.href, type: p.href ? undefined : "button", onClick: p.onClick },
      h(KindBox, { kind: p.kind, icon: p.icon, set: p.iconSet }),
      h("span", { className: "osf-rowtext" }, h("span", { className: "osf-rowtitle" }, p.title), p.meta ? h("span", { className: "osf-mono-meta" }, p.meta) : null),
      h("span", { className: "osf-chev" }, "›"));
  }
  function WritingRow(p) {
    var Tag = p.href ? "a" : "button";
    return h(Tag, { className: "osf-row is-writing", href: p.href, type: p.href ? undefined : "button", onClick: p.onClick },
      h("span", { className: "osf-wtitle" }, p.title), h("span", { className: "osf-mono-meta" }, p.meta));
  }
  function Rows(p) { return h("div", { className: "osf-rows" }, p.children); }

  /* ── Face (surface.css .eac-face) ────────────────────────────── */
  function Face(p) {
    var Tag = p.href ? "a" : "button";
    return h(Tag, { className: "su-face", href: p.href, type: p.href ? undefined : "button", onClick: p.onClick, style: { "--su-kc": kindVar(p.kind) } },
      h("span", { className: "su-face-glyph", "aria-hidden": "true" }, h(SurfaceIcon, { kind: p.icon || p.kind, set: p.iconSet, size: 17 })),
      h("span", { className: "su-face-cue", "aria-hidden": "true" }, "↗"),
      p.kicker ? h("span", { className: "su-face-kicker" }, p.kicker) : null,
      h("span", { className: "su-face-title" }, p.title),
      p.blurb ? h("span", { className: "su-face-blurb" }, p.blurb) : null,
      p.meta && p.meta.length ? h("span", { className: "su-face-meta" }, p.meta.map(function (m, i) { return h("span", { key: i }, m); })) : null);
  }
  function FaceGrid(p) { return h("div", { className: "su-face-grid" }, p.children); }

  /* ── Page pieces (templates/shell.tsx, page.tsx) ─────────────── */
  function TopBar(p) {
    var f = useState(!!p.following), following = p.onFollow ? !!p.following : f[0];
    return h("nav", { className: "ost-top", "aria-label": "Site" },
      h("span", { className: "ost-sitename" }, p.siteName),
      h("span", { className: "ost-top-links" },
        (p.links || []).map(function (l, i) { return h(Button, { key: i, variant: "tab", href: l.href || "#", active: l.active }, l.label); }),
        p.follow === false ? null : h("button", { type: "button", className: cx("ost-toplink is-follow", following && "is-on"), onClick: function () { if (p.onFollow) p.onFollow(!following); else f[1](!following); } },
          following ? "✓ Following" : "+ Follow")));
  }
  function Gateway(p) {
    var items = p.items || [];
    if (!items.length) return null;
    return h("aside", { className: "ost-gate", "aria-label": p.label || "Also offered" },
      h("span", { className: "ost-gate-label" }, p.label || "Also offered"),
      h("div", { className: "ost-gate-row" }, items.map(function (o, i) {
        var inner = [
          h("span", { key: "b", className: "osf-kbox ost-gate-box", style: { "--osf-kc": kindVar(o.kind) } }, h(SurfaceIcon, { kind: o.icon || o.kind, set: p.iconSet, size: 13 })),
          h("span", { key: "t", className: "ost-gate-text" }, h("span", { className: "ost-gate-kind" }, o.past ? o.kind + " · Past" : o.kind), h("span", { className: "ost-gate-title" }, o.title)),
          h("span", { key: "p", className: "ost-gate-plus", "aria-hidden": "true" }, "+")
        ];
        return o.inert ? h("div", { key: i, className: "ost-gate-face is-inert", "aria-disabled": "true" }, inner)
          : h("button", { key: i, type: "button", className: "ost-gate-face", onClick: o.onClick }, inner);
      })));
  }
  function TemplateShell(p) {
    return h("div", { className: "ost-page", "data-template": p.template || "event", style: { minHeight: 0, zoom: p.zoom === true ? undefined : 1 } },
      p.top || h(TopBar, { siteName: p.siteName, links: p.links, following: p.following, onFollow: p.onFollow }),
      h("main", { className: "ost-main" }, p.children),
      p.gateway === false ? null : h(Gateway, { items: p.offers, label: p.gatewayLabel, iconSet: p.iconSet }));
  }
  function OnNowCard(p) {
    return h("section", { className: "osf-onnow" },
      h(Picture, { src: p.picture, className: "osf-onnow-pic" }),
      h("div", { className: "osf-onnow-body" },
        h("span", { className: "osf-live" }, h("i"), p.live || "ON NOW"),
        h("h2", { className: "osf-onnow-title" }, p.title),
        p.standfirst ? h(Standfirst, null, p.standfirst) : null,
        h("div", { className: "osf-onnow-btns" },
          p.primary ? h(Button, { variant: "primary", onClick: p.primary.onClick }, p.primary.label) : null,
          p.quiet ? h(Button, { variant: "quiet", onClick: p.quiet.onClick }, p.quiet.label) : null)));
  }
  function OfferCards(p) {
    return h("section", null,
      h("h3", { className: "osf-sech" }, p.label || "Also offered"),
      h("div", { className: "osf-cards" }, (p.items || []).map(function (o, i) {
        return h("button", { key: i, type: "button", className: "osf-card", onClick: o.onClick },
          h("span", { className: "osf-plus" }, "+"),
          h(KindBox, { kind: o.kind, icon: o.icon, set: p.iconSet }),
          h("span", { className: "ost-gate-kind osf-cardkind" }, o.kind),
          h("span", { className: "osf-cardtitle" }, o.title));
      })));
  }
  function ProfileHead(p) {
    var f = useState(!!p.following), following = f[0];
    return h("header", { className: "osf-phead" },
      h(Picture, { src: p.portrait, className: "osf-pphoto" }),
      h("div", { className: "osf-pwho" },
        p.role ? h("span", { className: "osf-role" }, p.role) : null,
        h("h1", { className: "osf-pname" }, p.name),
        p.bio ? h("p", { className: "osf-pbio" }, p.bio) : null),
      h("div", { className: "osf-pside" },
        h("button", { type: "button", className: cx("osf-follow", following && "is-on"), onClick: function () { f[1](!following); } }, following ? "✓ Following" : "+ Follow"),
        p.followers != null ? h("span", { className: "osf-mono-meta" }, p.followers + " FOLLOWERS") : null,
        p.links && p.links.length ? h("div", { className: "osf-plinks" }, p.links.map(function (l, i) { return h("a", { key: i, href: l.href || "#" }, l.label); })) : null));
  }

  /* ── WritingStage (layers-read.tsx): a surface docked in the page ── */
  function WritingStage(p) {
    var pieces = p.pieces || [];
    var st = useState(p.initial || 0), i = st[0], set = st[1];
    var n = pieces.length, cur = pieces[i] || {};
    var go = function (d) { set((i + d + n) % n); };
    return h("div", { className: "osf-stage" },
      h("div", { className: "osf-stage-bar" }, h("span", { className: "osf-stage-kick" }, p.label || "Writing"), h("span", { className: "osf-stage-walk" }, (cur.numeral || i + 1) + " / " + (pieces[n - 1] && pieces[n - 1].numeral || n))),
      h("div", { className: "osf-stage-row" },
        h("button", { type: "button", className: "osf-stage-arrow", "aria-label": "Previous", onClick: function () { go(-1); } }, "‹"),
        h("div", { className: "osf-stage-card", style: p.height ? { height: p.height } : undefined },
          h(OfferFrame, { key: i, framed: false, kind: cur.kind || "writing", kicker: cur.kicker, title: cur.title, status: cur.status, primary: cur.primary, quiet: cur.quiet, headAction: cur.headAction, onClose: p.onClose },
            cur.standfirst ? h(Standfirst, null, cur.standfirst) : null, cur.body ? h(Prose, { text: cur.body }) : null)),
        h("button", { type: "button", className: "osf-stage-arrow", "aria-label": "Next", onClick: function () { go(1); } }, "›")),
      h("div", { className: "osf-stage-strip" }, pieces.map(function (pc, k) {
        return h("button", { key: k, type: "button", className: cx("osf-stage-chip", k === i && "is-on"), onClick: function () { set(k); } },
          h("span", { className: "osf-stage-thumb osf-ph" }),
          h("span", { className: "osf-stage-chipb" }, h("span", { className: "osf-stage-n" }, pc.numeral || k + 1), h("span", { className: "osf-stage-t" }, pc.title)));
      })));
  }


  /* ── Added 2026-11-29 (not in the kit) ───────────────────────── */
  /* Card: re-points the roles below it to one Bon card (bon-cards theme only). */
  function Card(p) { return h("div", { "data-card": p.card, className: p.className, style: p.style }, p.children); }
  function Switch(p) {
    var st = useState(!!p.defaultOn), on = p.on != null ? p.on : st[0];
    return h("button", { type: "button", role: "switch", "aria-checked": on, "aria-label": p.label, className: "su-switch", onClick: function () { if (p.onChange) p.onChange(!on); else st[1](!on); } });
  }
  function Settings(p) {
    return h("div", null, (p.rows || []).map(function (r, i) {
      return h("div", { key: i, className: "su-set" }, h("span", null, h("span", { className: "su-set-label" }, r.label), r.note ? h("span", { className: "su-set-note" }, r.note) : null), h(Switch, { label: r.label, defaultOn: r.on }));
    }));
  }
  function Poll(p) {
    var st = useState(p.voted != null ? p.voted : -1), voted = st[0];
    var opts = p.options || [], total = 0;
    opts.forEach(function (o, i) { total += (o.votes || 0) + (voted === i ? 1 : 0); });
    return h("div", { className: "su-poll", role: "radiogroup", "aria-label": p.question },
      opts.map(function (o, i) {
        var n = (o.votes || 0) + (voted === i ? 1 : 0), pct = voted < 0 || !total ? 0 : Math.round(n * 100 / total);
        return h("button", { key: i, type: "button", role: "radio", "aria-checked": voted === i, className: cx("su-poll-opt", voted === i && "is-on"), onClick: function () { st[1](i); } },
          h("i", { style: { width: pct + "%" } }), h("span", null, o.label), h("b", null, voted < 0 ? "" : pct + "%"));
      }),
      h("span", { className: "osf-mono-meta" }, voted < 0 ? (p.closes || "VOTE TO SEE RESULTS") : total + " VOTES"));
  }
  function Replies(p) {
    var st = useState(p.replies || []), list = st[0];
    var d = useState(""), draft = d[0];
    return h("div", null,
      list.map(function (r, i) {
        return h("div", { key: i, className: "su-reply" }, h("i", { className: "osf-av osf-ph", style: { width: 28, height: 28 } }),
          h("div", null, h("div", { className: "su-reply-head" }, h("span", { className: "su-reply-name" }, r.name), h("span", { className: "su-reply-when" }, r.when)), h("p", { className: "su-reply-text" }, r.text)));
      }),
      h("div", { className: "su-compose" },
        h("label", { className: "osf-field" }, h("span", { className: "osf-mono-label" }, "REPLY"), h("input", { className: "osf-input", value: draft, placeholder: p.placeholder || "Say something", onChange: function (e) { d[1](e.target.value); } })),
        h(Button, { variant: "primary", onClick: function () { if (!draft.trim()) return; st[1](list.concat([{ name: p.me || "You", when: "NOW", text: draft }])); d[1](""); } }, "Post")));
  }
  function PayBox(p) {
    var st = useState(p.amount || 20), amt = st[0];
    var fmt = function (v) { return (p.currency || "€") + v; };
    return h(OfferFrame, { card: p.card, kind: p.kind || "event", kicker: p.kicker || "Pay", title: p.title, crumb: p.crumb, status: p.status || "Card · secure", primary: { label: "Pay " + fmt(amt) }, quiet: { label: "Back" } },
      h("div", { className: "osf-payrow" }, h(Label, null, p.sliding ? "Sliding scale" : "Amount"), h("span", { className: "osf-payamt" }, fmt(amt))),
      p.sliding ? h("input", { className: "osf-range", type: "range", min: p.min || 10, max: p.max || 60, value: amt, onChange: function (e) { st[1](+e.target.value); }, "aria-label": "Amount" }) : null,
      h("div", { className: "osf-cardbox" }, h("div", { className: "osf-fakefield" }, "Card number"), h("div", { className: "osf-two" }, h("div", { className: "osf-fakefield" }, "MM / YY"), h("div", { className: "osf-fakefield" }, "CVC"))),
      h(Summary, { rows: [[p.title + " × 1", fmt(amt) + ".00"]], total: ["Total", fmt(amt) + ".00"] }));
  }
  function TextPage(p) {
    return h("article", { className: "su-article", "data-card": p.card || undefined },
      h("span", { className: "su-article-kick" }, p.kicker),
      h("h1", null, p.title),
      h("div", { className: "su-article-by" }, p.byline),
      h(Prose, { text: p.body }),
      p.pull ? h("p", { className: "su-pull" }, p.pull) : null,
      p.after ? h(Prose, { text: p.after }) : null);
  }
  function Warning(p) {
    return h(OfferFrame, { card: p.card || "cinnabar", gk: "warn", kind: "video", kicker: p.kicker || "Warning", title: p.title, status: p.status, primary: { label: p.confirm || "Remove" }, quiet: { label: p.cancel || "Keep" } },
      h("p", { className: "su-warn-big" }, p.lead), p.detail ? h("p", { className: "osf-note", style: { color: "var(--su-ink-muted)" } }, p.detail) : null);
  }
  function BonCards(p) {
    var cap = function (t) { return h("p", { className: "su-cards-cap" }, t); };
    return h("div", { className: "su-cards", "data-theme": p.theme || "bon-cards" },
      h("div", null, cap("paper · pay box"), h(PayBox, { card: "paper", title: "Running the Script", sliding: true, amount: 20 })),
      h("div", null, cap("lapis · RSVP"), h(OfferFrame, { card: "lapis", kind: "event", kicker: "Event · Thu 4 Dec", title: "Running the Script", status: "4 places left", primary: { label: "RSVP" }, quiet: { label: "Share" } },
        h(DateBlock, { day: "04", month: "DEC", time: "THU 19:30", venue: "The back room", length: "2 HOURS" }), h(RadioGroup, { options: [{ label: "Just me", aside: "1" }, { label: "Two", aside: "2" }] }))),
      h("div", null, cap("cinnabar · warning"), h(Warning, { title: "Remove this offer?", lead: "Twelve people are going. They will get an email that it is cancelled.", detail: "Payments are refunded in full. This cannot be undone.", status: "12 GOING" })),
      h("div", null, cap("moss · poll"), h(OfferFrame, { card: "moss", kind: "talk", kicker: "Poll · closes Friday", title: "Which act next week?", status: "Members only" },
        h(Poll, { question: "Which act next week?", options: [{ label: "Act two, again", votes: 5 }, { label: "Act three", votes: 8 }, { label: "Something new", votes: 2 }] }))),
      h("div", null, cap("moss · replies"), h(OfferFrame, { card: "moss", kind: "talk", kicker: "Talk · On reading aloud", title: "3 replies" },
        h(Replies, { replies: [{ name: "Ada", when: "2 H", text: "The pauses were the best part." }, { name: "Para Theater", when: "1 H", text: "Same room next week." }] }))),
      h("div", null, cap("moss · settings"), h(OfferFrame, { card: "moss", kind: "profile", kicker: "Settings", title: "Notifications", primary: { label: "Save" } },
        h(Settings, { rows: [{ label: "New replies", note: "An email when someone replies to you.", on: true }, { label: "Reminders", note: "The day before a meeting.", on: true }, { label: "Weekly digest", on: false }] }))),
      h("div", { style: { gridColumn: "1 / -1" } }, cap("paper · text page"), h(TextPage, { card: "paper", kicker: "Writing · 6 min read", title: "On reading aloud", byline: "PARA THEATER · 28 NOV 2026",
        body: "A scene read aloud is a different scene. The pauses belong to the reader, and the room hears them before anyone says a word about the text.",
        pull: "The pauses belong to the reader.", after: "We started with the second act, because nobody had read the first." })));
  }

  return {
    SurfaceStack: SurfaceStack, OfferFrame: OfferFrame, Face: Face, FaceGrid: FaceGrid, WritingStage: WritingStage,
    TemplateShell: TemplateShell, TopBar: TopBar, Gateway: Gateway, OnNowCard: OnNowCard, OfferCards: OfferCards, ProfileHead: ProfileHead,
    SurfaceIcon: SurfaceIcon, KindBox: KindBox, Button: Button, Field: Field, Radio: Radio, RadioGroup: RadioGroup, Check: Check,
    Summary: Summary, Failure: Failure, DateBlock: DateBlock, Label: Label, Program: Program, Tags: Tags, Spec: Spec,
    AttendeeStack: AttendeeStack, Prose: Prose, Standfirst: Standfirst, Picture: Picture, Row: Row, WritingRow: WritingRow, Rows: Rows,
    Card: Card, Switch: Switch, Settings: Settings, Poll: Poll, Replies: Replies, PayBox: PayBox, TextPage: TextPage, Warning: Warning, BonCards: BonCards,
    KIND_ICON: KIND_ICON
  };
})();
