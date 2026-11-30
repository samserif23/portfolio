import { useCallback, useEffect, useMemo, useState } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FishboneDiagram } from "@/components/FishboneDiagram";
import { InsightsAndPrinciples } from "@/components/InsightsAndPrinciples";
import {
  isSameSelection,
  resolveArtifactSelection,
  type ArtifactSelection,
} from "@/data/research-artifact";

export default function Index() {
  const [selection, setSelection] = useState<ArtifactSelection | null>(null);

  const handleSelect = useCallback((next: ArtifactSelection) => {
    setSelection((prev) => (isSameSelection(prev, next) ? null : next));
  }, []);

  const handleReset = useCallback(() => {
    setSelection(null);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelection(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const resolved = useMemo(() => resolveArtifactSelection(selection), [selection]);

  return (
    <div className="min-h-screen bg-wire-canvas wire-grid-bg text-wire-ink">
      <div className="mx-auto max-w-[1240px] px-4 py-4 sm:px-6 lg:px-8 lg:py-5">
        <header className="mb-3">
          <p className="font-mono text-[11px] font-medium tracking-wider text-wire-muted uppercase">
            Federal Grant Finder · UX Case Study
          </p>
          <h1 className="mt-1.5 text-2xl font-semibold tracking-normal text-wire-ink sm:text-3xl">
            Research Goals and Debrief
          </h1>
          <p className="mt-1 text-sm text-wire-muted">
            From collaboration barriers to a clearer path to partnership.
          </p>
        </header>

        {/* Sticky wireframe trace bar */}
        <div
          role="status"
          aria-live="polite"
          className="sticky top-2 z-20 mb-3 flex flex-wrap items-center justify-between gap-2 border-y border-border bg-wire-surface/95 px-3 py-1.5 backdrop-blur-xs"
        >
          {resolved.isActive ? (
            <>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
                <span className="font-mono text-[10px] font-semibold tracking-wider text-wire-accent uppercase">
                  {resolved.layerTag}
                </span>
                <span className="font-semibold text-wire-ink">{resolved.label}</span>
                <span className="font-mono text-[11px] text-wire-muted">
                  {resolved.itemIds.size} {resolved.itemIds.size === 1 ? "signal" : "signals"} &middot;{" "}
                  {resolved.insightIds.size} {resolved.insightIds.size === 1 ? "insight" : "insights"} &middot;{" "}
                  {resolved.principleIds.size} {resolved.principleIds.size === 1 ? "principle" : "principles"}
                </span>
              </div>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Clear trace"
                title="Clear trace"
                onClick={handleReset}
                className="size-6 shrink-0 text-wire-accent hover:bg-wire-accent-soft"
              >
                <X aria-hidden="true" />
              </Button>
            </>
          ) : (
            <>
              <span className="font-mono text-[11px] text-wire-muted">
                01 Research &rarr; 02 Insights &rarr; 03 Design direction
              </span>
            </>
          )}
        </div>

        <main>
          <FishboneDiagram
            resolved={resolved}
            selection={selection}
            onSelect={handleSelect}
            onReset={handleReset}
          />
          <InsightsAndPrinciples resolved={resolved} selection={selection} onSelect={handleSelect} />
        </main>
      </div>
    </div>
  );
}
