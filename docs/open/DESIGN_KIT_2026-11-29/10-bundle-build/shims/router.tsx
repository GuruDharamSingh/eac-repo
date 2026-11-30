// Stand-in for packages/cms-ui/src/surface/SurfaceRouter.tsx in the design-system bundle: only `custom`
// descriptors render (the offer layers and the stage's faces). The real router imports every app surface.
import * as React from "react";
import { useSurface } from "/app/packages/cms-ui/src/surface/context";
import { SurfaceFrame } from "/app/packages/cms-ui/src/surface/SurfaceShell";

export function SurfaceRouter({ descriptor }: { descriptor: any }) {
  const { connectors } = useSurface();
  if (descriptor.type === "custom") {
    const render = (connectors as any).custom?.[descriptor.key];
    if (render) return <>{render({ descriptor })}</>;
  }
  return (
    <SurfaceFrame kind="neutral" title={descriptor.title ?? "Not in the design system"}>
      <p className="eac-surface-empty">This surface is drawn by the app, not by the design-system bundle.</p>
    </SurfaceFrame>
  );
}
