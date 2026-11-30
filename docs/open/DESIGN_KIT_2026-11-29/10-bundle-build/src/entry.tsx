// EAC Surface UI bundle entry (design-system reference build, 2026-11-30).
//
// Two layers:
//   1. The hand-written composition kit (legacy.js, 2026-11-29): props-only pieces for composing mock-ups.
//   2. Real components compiled from the repo (packages/cms-ui offer-surface and surface, apps/development
//      SurfaceFan), each behind a small wrapper that supplies sample data so it renders with no host.
// Nothing here fetches or saves: actions are the templates' sample actions or plain callbacks.

import * as React from "react";
import { legacy } from "./legacy.js";

import { OfferSurfaceRoot } from "/app/packages/cms-ui/src/offer-surface/OfferSurfaceRoot";
import { sampleData, endedSampleData, sampleActions } from "/app/packages/cms-ui/src/offer-surface/templates/sample";
import { TEMPLATES } from "/app/packages/cms-ui/src/offer-surface/templates/types";
import { EventTemplate } from "/app/packages/cms-ui/src/offer-surface/templates/event";
import { AnnouncementTemplate } from "/app/packages/cms-ui/src/offer-surface/templates/announcement";
import { NoteTemplate } from "/app/packages/cms-ui/src/offer-surface/templates/note";
import { ServiceTemplate } from "/app/packages/cms-ui/src/offer-surface/templates/service";
import { ArtworkTemplate } from "/app/packages/cms-ui/src/offer-surface/templates/artwork";
import { SeriesTemplate } from "/app/packages/cms-ui/src/offer-surface/templates/series";
import { EssayTemplate } from "/app/packages/cms-ui/src/offer-surface/templates/essay";
import { FeatureTemplate } from "/app/packages/cms-ui/src/offer-surface/templates/feature";
import { DocumentTemplate } from "/app/packages/cms-ui/src/offer-surface/templates/document";
import { GazetteTemplate } from "/app/packages/cms-ui/src/offer-surface/templates/gazette";
import { ProfileTemplate } from "/app/packages/cms-ui/src/offer-surface/templates/profile";

import { SurfaceFrame, SurfaceChromeProvider, SurfaceSection, SurfaceFacts, ActionButton } from "/app/packages/cms-ui/src/surface/SurfaceShell";
import { SurfaceCard as RealSurfaceCard } from "/app/packages/cms-ui/src/surface/SurfaceCard";
import { SurfaceStage as RealSurfaceStage } from "/app/packages/cms-ui/src/surface/SurfaceStage";
import { kindMeta } from "/app/packages/cms-ui/src/surface/kinds";

import { SurfaceFan as RealSurfaceFan } from "/app/apps/development/src/ideas/forum-surface-fan/SurfaceFan";

/* ── Offer page templates ─────────────────────────────────────────────── */

const TEMPLATE_COMPONENTS: Record<string, React.ComponentType<{ data: any }>> = {
  event: EventTemplate,
  announcement: AnnouncementTemplate,
  note: NoteTemplate,
  service: ServiceTemplate,
  artwork: ArtworkTemplate,
  series: SeriesTemplate,
  essay: EssayTemplate,
  feature: FeatureTemplate,
  document: DocumentTemplate,
  gazette: GazetteTemplate,
  profile: ProfileTemplate,
};

interface OfferPageProps {
  /** One of the eleven template ids. */
  template?: string;
  /** Look overrides: font (font template), icons (icon set), mark (phone head mark), tint, sheet. */
  look?: Record<string, unknown>;
  /** Move the sample's dates into the past (ended state). */
  ended?: boolean;
  /** Your own TemplateData; start from EACSurfaceUI.sampleData(template) and change fields. */
  data?: any;
  /** Called with the sample data before it is drawn, to change a few fields in place. */
  edit?: (data: any) => void;
}

/** One offer page as an org site draws it, with its live layer flows (RSVP, pay, follow, join). */
function OfferPage({ template = "event", look, ended, data, edit }: OfferPageProps) {
  const key = template + JSON.stringify(look || {}) + (ended ? "|ended" : "");
  const d = React.useMemo(() => {
    let x = data ?? sampleData(template as any, (look || {}) as any);
    if (ended) x = endedSampleData(x);
    if (edit) edit(x);
    return x;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, data]);
  const C = TEMPLATE_COMPONENTS[template] ?? EventTemplate;
  return (
    <OfferSurfaceRoot data={d} actions={sampleActions} syncUrl={false}>
      <C data={d} />
    </OfferSurfaceRoot>
  );
}

function pageFor(template: string) {
  const F = (p: Omit<OfferPageProps, "template">) => <OfferPage {...p} template={template} />;
  return F;
}
const EventPage = pageFor("event");
const AnnouncementPage = pageFor("announcement");
const NotePage = pageFor("note");
const ServicePage = pageFor("service");
const ArtworkPage = pageFor("artwork");
const SeriesPage = pageFor("series");
const EssayPage = pageFor("essay");
const FeaturePage = pageFor("feature");
const DocumentPage = pageFor("document");
const GazettePage = pageFor("gazette");
const ProfilePage = pageFor("profile");

/* ── The shared surface (packages/cms-ui/src/surface) ─────────────────── */

interface SurfacePopupProps {
  kind?: string;
  /** compact 440 · standard 640 · wide 940 · full 1180. Default: the kind's own size. */
  size?: "compact" | "standard" | "wide" | "full";
  title?: string;
  kicker?: React.ReactNode;
  rail?: React.ReactNode;
  actions?: any[];
  status?: React.ReactNode;
  statusTone?: "normal" | "error";
  flush?: boolean;
  /** Draws ← and "‹ label ·" in the head, as a pushed layer does. */
  backLabel?: string | null;
  onBack?: () => void;
  onClose?: () => void;
  /** Draw as the phone bottom sheet (≤640px look) whatever the frame width. */
  phone?: boolean;
  children?: React.ReactNode;
}

/** The shared popup drawn in place (no dialog, no scrim): head, body with optional rail, foot. */
function SurfacePopup(p: SurfacePopupProps) {
  const meta = kindMeta(p.kind);
  const size = p.size ?? meta.size;
  const chrome = React.useMemo(
    () => ({
      onClose: p.onClose ?? (() => {}),
      onBack: p.backLabel ? p.onBack ?? (() => {}) : undefined,
      backLabel: p.backLabel ?? null,
    }),
    [p.onClose, p.onBack, p.backLabel]
  );
  return (
    <div className="su-popup" data-size={size} data-kind={p.kind ?? "neutral"} data-phone={p.phone ? "" : undefined}>
      <div className="eac-surface-panel">
        <SurfaceChromeProvider value={chrome}>
          <SurfaceFrame
            kind={p.kind ?? "neutral"}
            title={p.title}
            kicker={p.kicker}
            rail={p.rail}
            actions={p.actions}
            status={p.status}
            statusTone={p.statusTone}
            flush={p.flush}
          >
            {p.children}
          </SurfaceFrame>
        </SurfaceChromeProvider>
      </div>
    </div>
  );
}

/** The real face (SurfaceCard.tsx). Without `surface` or `href` it is drawn inert; pass onClick to make it a button. */
function SurfaceCard(p: any) {
  return <RealSurfaceCard {...p} />;
}

interface StageFaceInput {
  id?: string;
  title: string;
  kind?: string;
  numeral?: string;
  kicker?: string;
  teaser?: string;
  cover?: string;
  /** Opens over the current face as a pushed layer instead of joining ‹ ›. */
  pushes?: boolean;
  /** What the face's surface shows. */
  body?: React.ReactNode;
  actions?: any[];
  status?: React.ReactNode;
  rail?: React.ReactNode;
}

interface SurfaceStageProps {
  faces: StageFaceInput[];
  label?: string;
  layout?: "docked" | "phone";
  height?: number | string;
  showStrip?: boolean;
  initialId?: string;
  /** Phone layout: the band above the panel. */
  media?: (face: any) => React.ReactNode;
  dockFoot?: React.ReactNode;
}

const STAGE_KEY = "su-stage-face";

/** The docked surface (SurfaceStage.tsx): a surface in the page, ‹ › over its faces, a strip of faces under it. */
function SurfaceStage(p: SurfaceStageProps) {
  const byId = React.useMemo(() => {
    const m: Record<string, StageFaceInput> = {};
    p.faces.forEach((f, i) => (m[f.id ?? String(i)] = f));
    return m;
  }, [p.faces]);
  const faces = React.useMemo(
    () =>
      p.faces.map((f, i) => {
        const id = f.id ?? String(i);
        return {
          id,
          title: f.title,
          kind: f.kind,
          numeral: f.numeral ?? null,
          kicker: f.kicker ?? null,
          teaser: f.teaser ?? null,
          cover: f.cover ?? null,
          pushes: f.pushes,
          descriptor: { type: "custom", key: STAGE_KEY, title: f.title, kind: f.kind, props: { id } },
        };
      }),
    [p.faces]
  );
  const custom = React.useMemo(
    () => ({
      [STAGE_KEY]: ({ descriptor }: any) => {
        const f = byId[descriptor.props?.id];
        if (!f) return null;
        return (
          <SurfaceFrame kind={f.kind ?? "neutral"} title={f.title} kicker={f.kicker} actions={f.actions} status={f.status} rail={f.rail}>
            {f.body}
          </SurfaceFrame>
        );
      },
    }),
    [byId]
  );
  return (
    <RealSurfaceStage
      faces={faces as any}
      label={p.label ?? "Stage"}
      custom={custom as any}
      layout={p.layout}
      height={p.height}
      showStrip={p.showStrip}
      initialId={p.initialId}
      media={p.media}
      dockFoot={p.dockFoot}
      urlParam={null}
    />
  );
}

/* ── Kinds ────────────────────────────────────────────────────────────── */

const SURFACE_KINDS = [
  "post", "event", "meeting", "series", "workshop", "service", "product", "questionnaire", "poll", "calendar",
  "gallery", "board", "forum", "compose", "document", "idea", "define", "place", "neutral",
] as const;

/** Surface-system kind → design-system kind (README, "Names in the code today"; proposed). */
const SU_KIND: Record<string, string> = {
  post: "writing", board: "writing", compose: "writing", document: "writing",
  event: "event", meeting: "event", workshop: "event", calendar: "event",
  series: "series",
  service: "service", product: "service",
  gallery: "artwork", questionnaire: "artwork", poll: "artwork", idea: "artwork", define: "artwork",
  forum: "talk", place: "place", neutral: "profile",
};

function kindInfo(kind: string) {
  const m = kindMeta(kind);
  return { kind, label: m.label, glyph: m.glyph, size: m.size, su: SU_KIND[kind] ?? "profile" };
}

/** Specimen: every surface kind with its glyph, label, default width and the design-system kind it reads. */
function SurfaceKinds({ kinds }: { kinds?: string[] }) {
  const list = (kinds ?? (SURFACE_KINDS as unknown as string[])).map(kindInfo);
  return (
    <div className="su-kinds">
      {list.map((k) => (
        <div key={k.kind} className="su-kinds-row" data-kind={k.kind} style={{ ["--su-kc" as any]: `var(--su-kind-${k.su})` }}>
          <span className="su-kinds-glyph" aria-hidden>{k.glyph}</span>
          <span className="su-kinds-name">{k.kind}</span>
          <span className="su-kinds-label">{k.label || "—"}</span>
          <span className="su-kinds-size">{k.size}</span>
          <span className="su-kinds-su">su-kind-{k.su}</span>
        </div>
      ))}
    </div>
  );
}

/* ── SurfaceFan (apps/development, mock 2026-11-27) ───────────────────── */

const FAN_TUNING = { shape: "arc", radius: 430, spread: 56, offset: 140, length: 210, level: false } as const;

interface FanTabInput {
  id: string;
  label: string;
  icon: string;
  title?: string;
  hint?: string;
  /** First column: rows of { label, meta?, sub? } or any node. */
  items?: { label: string; meta?: string; sub?: string }[];
  panel?: React.ReactNode;
  /** Second column per `sub` key. */
  subs?: Record<string, { title?: string; items?: { label: string; meta?: string }[]; panel?: React.ReactNode }>;
}

function FanRows({ items, onSub }: { items: { label: string; meta?: string; sub?: string }[]; onSub?: (k: string) => void }) {
  return (
    <div className="sfan-list">
      {items.map((it, i) => (
        <button key={i} type="button" className="sfan-row" onClick={it.sub && onSub ? () => onSub(it.sub!) : undefined}>
          <span>{it.label}</span>
          {it.meta ? <small>{it.meta}</small> : it.sub ? <small aria-hidden>›</small> : null}
        </button>
      ))}
    </div>
  );
}

/** The edge fan: a button on the right edge fans its tabs out; each tab opens its options to the left. */
function SurfaceFan({ tabs, startOpen = true, startTab, height = 560, dim = 0.32, shape = "arc", children }: { tabs: FanTabInput[]; startOpen?: boolean; startTab?: string; height?: number; dim?: number; shape?: "arc" | "line" | "stack"; children?: React.ReactNode }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [size, setSize] = React.useState({ w: 900, h: height });
  const [state, setState] = React.useState<{ open: boolean; active: string | null; sub: string | null }>({
    open: startOpen,
    active: startOpen ? startTab ?? tabs[0]?.id ?? null : null,
    sub: null,
  });
  React.useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setSize({ w: el.clientWidth, h: el.clientHeight }));
    ro.observe(el);
    setSize({ w: el.clientWidth, h: el.clientHeight });
    return () => ro.disconnect();
  }, []);
  const real = tabs.map((t) => ({
    id: t.id,
    label: t.label,
    icon: t.icon,
    hint: t.hint,
    title: t.title ?? t.label,
    panel: (api: any) => t.panel ?? <FanRows items={t.items ?? []} onSub={(k) => api.openSub(k)} />,
    sub: t.subs ? (key: string) => (t.subs![key]?.panel ?? <FanRows items={t.subs![key]?.items ?? []} />) : undefined,
    subTitle: t.subs ? (key: string) => t.subs![key]?.title ?? key : undefined,
  }));
  return (
    <div ref={ref} className="su-fan" style={{ height }}>
      {children ? <div className="su-fan-page">{children}</div> : null}
      <RealSurfaceFan
        tabs={real as any}
        tuning={{ ...FAN_TUNING, shape } as any}
        size={size}
        duration={340}
        stagger={40}
        dim={dim}
        reduceMotion={false}
        open={state.open}
        active={state.active}
        sub={state.sub}
        onChange={setState}
      />
    </div>
  );
}

/* ── Export ───────────────────────────────────────────────────────────── */

(window as any).EACSurfaceUI = {
  ...legacy,
  // real, compiled from the repo
  OfferPage, EventPage, AnnouncementPage, NotePage, ServicePage, ArtworkPage, SeriesPage, EssayPage, FeaturePage,
  DocumentPage, GazettePage, ProfilePage,
  SurfacePopup, SurfaceSection, SurfaceFacts, ActionButton, SurfaceCard, SurfaceStage, SurfaceKinds, SurfaceFan,
  // data helpers
  sampleData, endedSampleData, TEMPLATES, SURFACE_KINDS, SU_KIND, kindInfo,
};
