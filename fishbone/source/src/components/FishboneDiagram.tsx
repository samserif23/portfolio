import type { KeyboardEvent } from "react";
import {
  FISHBONE_BRANCHES,
  FISHBONE_ITEMS,
  NETWORK_ZONES,
  type ArtifactSelection,
  type BranchId,
  type ResolvedSelection,
  type ZoneId,
} from "@/data/research-artifact";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface FishboneDiagramProps {
  resolved: ResolvedSelection;
  selection: ArtifactSelection | null;
  onSelect: (next: ArtifactSelection) => void;
  onReset: () => void;
}

const SPINE_Y = 260;
const ARC_CX = -160;
const ARC_R1 = 628;
const ARC_R2 = 995;
const TOP_CAP_Y = 86;
const TOP_RIB_YS = [128, 170, 212] as const;
const BOTTOM_CAP_Y = 308;
const BOTTOM_RIB_YS = [350, 392, 434] as const;
const DIAG_MAX_DY = 174;

const ZONE_GEOMETRY: Record<ZoneId, { x0: number; xEnd: number; fill: string }> = {
  current: { x0: 166, xEnd: 416, fill: "var(--zone-current)" },
  barriers: { x0: 516, xEnd: 788, fill: "var(--zone-barriers)" },
  ideal: { x0: 880, xEnd: 1168, fill: "var(--zone-ideal)" },
};

function diagX(x0: number, y: number): number {
  return x0 + (Math.abs(y - SPINE_Y) / DIAG_MAX_DY) * 68;
}

function onKeyActivate(e: KeyboardEvent, action: () => void) {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    action();
  }
}

export function FishboneDiagram({ resolved, selection, onSelect, onReset }: FishboneDiagramProps) {
  const isZoneLit = (id: ZoneId) => !resolved.isActive || resolved.zoneIds.has(id);
  const isBranchLit = (id: BranchId) => !resolved.isActive || resolved.branchIds.has(id);
  const isItemLit = (id: string) => !resolved.isActive || resolved.itemIds.has(id);
  const isItemExact = (id: string) => selection?.type === "item" && selection.id === id;
  const isBranchExact = (id: BranchId) => selection?.type === "branch" && selection.id === id;
  const isZoneExact = (id: ZoneId) => selection?.type === "zone" && selection.id === id;

  return (
    <section aria-label="Layer 01: Fishbone and concentric network levels" className="border-y border-border bg-wire-surface">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-4 py-2">
        <span className="font-mono text-[11px] font-medium tracking-wider text-wire-muted uppercase">
          01 · Collaboration landscape
        </span>
        <span className="font-mono text-[11px] text-wire-muted">
          Current Network → Networking Barriers → Ideal Network
        </span>
      </div>

      {/* Desktop horizontal fishbone + 3 concentric arcs */}
      <div className="hidden lg:block">
        <div className="relative w-full overflow-hidden border-b border-border">
          <svg
            viewBox="0 20 1200 480"
            className="block h-auto w-full select-none"
            role="img"
            aria-label="Interactive fishbone diagram across Current Network, Networking Barriers, and Ideal Network"
          >
            <defs>
              <clipPath id="fishbone-canvas-clip">
                <rect x="0" y="0" width="1200" height="520" />
              </clipPath>
            </defs>

            <g clipPath="url(#fishbone-canvas-clip)">
              {/* Concentric network zones painted outer to inner */}
              <rect
                x="0"
                y="0"
                width="1200"
                height="520"
                fill={ZONE_GEOMETRY.ideal.fill}
                opacity={isZoneLit("ideal") ? 1 : 0.42}
                className="cursor-pointer transition-opacity duration-200"
                onClick={() => onSelect({ type: "zone", id: "ideal" })}
              />
              <circle
                cx={ARC_CX}
                cy={SPINE_Y}
                r={ARC_R2}
                fill={ZONE_GEOMETRY.barriers.fill}
                opacity={isZoneLit("barriers") ? 1 : 0.42}
                className="cursor-pointer transition-opacity duration-200"
                onClick={() => onSelect({ type: "zone", id: "barriers" })}
              />
              <circle
                cx={ARC_CX}
                cy={SPINE_Y}
                r={ARC_R1}
                fill={ZONE_GEOMETRY.current.fill}
                opacity={isZoneLit("current") ? 1 : 0.42}
                className="cursor-pointer transition-opacity duration-200"
                onClick={() => onSelect({ type: "zone", id: "current" })}
              />

              {/* Concentric boundary arcs */}
              <circle
                cx={ARC_CX}
                cy={SPINE_Y}
                r={ARC_R1}
                fill="none"
                stroke={
                  resolved.isActive && (resolved.zoneIds.has("current") || resolved.zoneIds.has("barriers"))
                    ? "var(--wire-accent)"
                    : "var(--wire-ink)"
                }
                strokeWidth={resolved.isActive && isZoneExact("current") ? 2.2 : 1.4}
                strokeDasharray={resolved.isActive ? undefined : "none"}
                opacity={resolved.isActive && !isZoneLit("current") && !isZoneLit("barriers") ? 0.3 : 0.85}
                className="pointer-events-none transition-all duration-200"
              />
              <circle
                cx={ARC_CX}
                cy={SPINE_Y}
                r={ARC_R2}
                fill="none"
                stroke={
                  resolved.isActive && (resolved.zoneIds.has("barriers") || resolved.zoneIds.has("ideal"))
                    ? "var(--wire-accent)"
                    : "var(--wire-ink)"
                }
                strokeWidth={resolved.isActive && (isZoneExact("barriers") || isZoneExact("ideal")) ? 2.2 : 1.4}
                opacity={resolved.isActive && !isZoneLit("barriers") && !isZoneLit("ideal") ? 0.3 : 0.85}
                className="pointer-events-none transition-all duration-200"
              />
            </g>

            {/* Central horizontal fishbone spine */}
            <line
              x1="134"
              y1={SPINE_Y}
              x2="1172"
              y2={SPINE_Y}
              stroke={resolved.isActive ? "var(--wire-accent)" : "var(--wire-ink)"}
              strokeWidth={resolved.isActive ? 1.8 : 1.4}
              opacity={resolved.isActive ? 0.9 : 0.75}
              className="pointer-events-none transition-all duration-200"
            />

            {/* Origin node: Grant Applicant */}
            <g
              role="button"
              tabIndex={0}
              aria-label="Grant Applicant origin node — reset or view full flow"
              className="cursor-pointer focus:outline-none"
              onClick={() => (resolved.isActive ? onReset() : onSelect({ type: "north-star" }))}
              onKeyDown={(e) => onKeyActivate(e, () => (resolved.isActive ? onReset() : onSelect({ type: "north-star" })))}
            >
              <circle
                cx="82"
                cy={SPINE_Y}
                r="52"
                fill="var(--wire-surface)"
                stroke={resolved.isActive ? "var(--wire-accent)" : "var(--wire-ink)"}
                strokeWidth={resolved.isActive ? 2 : 1.4}
              />
              <circle cx="82" cy={SPINE_Y - 21} r="7" fill="var(--wire-muted)" />
              <path
                d={`M 69 ${SPINE_Y - 5} C 69 ${SPINE_Y - 12}, 95 ${SPINE_Y - 12}, 95 ${SPINE_Y - 5}`}
                fill="var(--wire-muted)"
              />
              <text x="82" y={SPINE_Y + 14} textAnchor="middle" fontSize="13" fontWeight="500" fill="var(--wire-ink)">
                Grant
              </text>
              <text x="82" y={SPINE_Y + 30} textAnchor="middle" fontSize="13" fontWeight="500" fill="var(--wire-ink)">
                Applicant
              </text>
            </g>

            {/* 6 Fishbone Branches & 18 Interactive Ribs */}
            {FISHBONE_BRANCHES.map((branch) => {
              const geo = ZONE_GEOMETRY[branch.zoneId];
              const items = FISHBONE_ITEMS.filter((item) => item.branchId === branch.id);
              const ribYs = branch.position === "top" ? TOP_RIB_YS : BOTTOM_RIB_YS;
              const capY = branch.position === "top" ? TOP_CAP_Y : BOTTOM_CAP_Y;
              const branchLit = isBranchLit(branch.id);
              const branchExact = isBranchExact(branch.id);
              const tipY = branch.position === "top" ? TOP_CAP_Y : BOTTOM_RIB_YS[2];
              const tipX = diagX(geo.x0, tipY);
              const capX = diagX(geo.x0, capY);

              return (
                <g key={branch.id} className="transition-opacity duration-200" opacity={branchLit ? 1 : 0.28}>
                  {/* Main diagonal rib + outer cap line */}
                  <line
                    x1={geo.x0}
                    y1={SPINE_Y}
                    x2={tipX}
                    y2={tipY}
                    stroke={resolved.isActive && branchLit ? "var(--wire-accent)" : "var(--wire-ink)"}
                    strokeWidth={branchExact ? 2.2 : 1.4}
                    className="pointer-events-none"
                  />
                  <line
                    x1={capX}
                    y1={capY}
                    x2={geo.xEnd}
                    y2={capY}
                    stroke={resolved.isActive && branchLit ? "var(--wire-accent)" : "var(--wire-ink)"}
                    strokeWidth={branchExact ? 1.8 : 1.15}
                    opacity={0.75}
                    className="pointer-events-none"
                  />

                  {/* Clickable branch title */}
                  <g
                    role="button"
                    tabIndex={0}
                    aria-pressed={branchExact}
                    aria-label={`Select branch: ${branch.title}`}
                    className="cursor-pointer focus:outline-none"
                    onClick={() => onSelect({ type: "branch", id: branch.id })}
                    onKeyDown={(e) => onKeyActivate(e, () => onSelect({ type: "branch", id: branch.id }))}
                  >
                    <rect
                      x={tipX - 8}
                      y={branch.position === "top" ? 30 : 444}
                      width={geo.xEnd - tipX + 14}
                      height={48}
                      rx="4"
                      fill={branchExact ? "var(--wire-accent-soft)" : "transparent"}
                      stroke={branchExact ? "var(--wire-accent)" : "transparent"}
                      strokeWidth="1"
                    />
                    {branch.lines.map((line, lineIdx) => {
                      const baseY =
                        branch.position === "top"
                          ? branch.lines.length === 1
                            ? 70
                            : 52 + lineIdx * 19
                          : branch.lines.length === 1
                            ? 468
                            : 462 + lineIdx * 19;
                      return (
                        <text
                          key={line}
                          x={geo.xEnd}
                          y={baseY}
                          textAnchor="end"
                          fontSize="15"
                          fontWeight="600"
                          fill={branchExact || (resolved.isActive && branchLit) ? "var(--wire-accent)" : "var(--wire-ink)"}
                        >
                          {line}
                        </text>
                      );
                    })}
                  </g>

                  {/* 3 horizontal sub-items per branch */}
                  {items.map((item, idx) => {
                    const y = ribYs[idx] ?? SPINE_Y;
                    const xStart = diagX(geo.x0, y);
                    const prevY = idx === 0 ? capY : (ribYs[idx - 1] ?? capY);
                    const bandX = Math.max(xStart, diagX(geo.x0, prevY)) + 4;
                    const itemLit = isItemLit(item.id);
                    const itemExact = isItemExact(item.id);
                    const highlighted = resolved.isActive && itemLit;

                    return (
                      <g
                        key={item.id}
                        role="button"
                        tabIndex={0}
                        aria-pressed={itemExact}
                        aria-label={`Select signal: ${item.label}`}
                        className="group cursor-pointer focus:outline-none"
                        opacity={itemLit ? 1 : 0.32}
                        onClick={() => onSelect({ type: "item", id: item.id })}
                        onKeyDown={(e) => onKeyActivate(e, () => onSelect({ type: "item", id: item.id }))}
                      >
                        <rect
                          x={bandX}
                          y={prevY + 5}
                          width={Math.max(20, geo.xEnd - bandX + 2)}
                          height={32}
                          rx="3"
                          fill={itemExact ? "var(--wire-accent-soft)" : "transparent"}
                          stroke={itemExact ? "var(--wire-accent)" : "transparent"}
                          strokeDasharray={itemExact ? "none" : "3 2"}
                          className="transition-colors group-hover:fill-wire-accent-soft/80"
                        />
                        <line
                          x1={xStart}
                          y1={y}
                          x2={geo.xEnd}
                          y2={y}
                          stroke={highlighted ? "var(--wire-accent)" : "var(--wire-ink)"}
                          strokeWidth={highlighted ? 1.8 : 1.1}
                          opacity={highlighted ? 1 : 0.65}
                        />
                        {highlighted && (
                          <circle cx={xStart} cy={y} r="3.2" fill="var(--wire-accent)" />
                        )}
                        <text
                          x={geo.xEnd - 4}
                          y={y - 14}
                          textAnchor="end"
                          fontSize="11.5"
                          fontWeight={highlighted ? "600" : "400"}
                          fill={highlighted ? "var(--wire-ink)" : "var(--wire-muted)"}
                          className="transition-colors group-hover:fill-wire-ink"
                        >
                          {item.label}
                        </text>
                      </g>
                    );
                  })}
                </g>
              );
            })}
          </svg>
        </div>

        {/* 3-Column Network Level Footers aligned under concentric rings */}
        <div className="grid grid-cols-3 divide-x divide-border">
          {NETWORK_ZONES.map((zone) => {
            const lit = isZoneLit(zone.id);
            const exact = isZoneExact(zone.id);
            return (
              <Button variant="ghost"
                key={zone.id}
                type="button"
                aria-pressed={exact}
                onClick={() => onSelect({ type: "zone", id: zone.id })}
                className={cn(
                  "flex h-auto flex-col items-start justify-start gap-0 whitespace-normal rounded-none px-4 py-2 text-left transition-colors hover:bg-wire-accent-soft/50",
                  exact && "bg-wire-accent-soft",
                  !lit && "opacity-40"
                )}
              >
                <span className={cn("mt-0.5 text-sm font-semibold", exact ? "text-wire-accent" : "text-wire-ink")}>
                  {zone.label}
                </span>
              </Button>
            );
          })}
        </div>
      </div>

      {/* Mobile stacked vertical wireframe fallback */}
      <div className="space-y-2 py-2 lg:hidden">
        {NETWORK_ZONES.map((zone) => {
          const branches = FISHBONE_BRANCHES.filter((b) => b.zoneId === zone.id);
          const zoneLit = isZoneLit(zone.id);
          const zoneExact = isZoneExact(zone.id);
          return (
            <div
              key={zone.id}
              className={cn(
                "border-b border-border bg-wire-surface transition-opacity",
                zoneExact && "border-wire-accent",
                !zoneLit && "opacity-45"
              )}
            >
              <Button variant="ghost"
                type="button"
                aria-pressed={zoneExact}
                onClick={() => onSelect({ type: "zone", id: zone.id })}
                className={cn(
                  "flex h-auto w-full items-center justify-between gap-2 whitespace-normal rounded-none px-3.5 py-2 text-left",
                  zoneExact && "bg-wire-accent-soft"
                )}
              >
                <div>
                  <span className="block font-mono text-[10px] text-wire-muted uppercase">Ring {zone.step}</span>
                  <span className="text-sm font-semibold text-wire-ink">{zone.label}</span>
                </div>
                <span className="text-xs text-wire-muted">{zone.subtitle}</span>
              </Button>

              <details className="group">
                <summary className="cursor-pointer px-3.5 pb-2 text-xs text-wire-muted">6 research signals</summary>
                <div className="divide-y divide-border">
                {branches.map((branch) => {
                  const items = FISHBONE_ITEMS.filter((i) => i.branchId === branch.id);
                  const branchExact = isBranchExact(branch.id);
                  return (
                    <div key={branch.id} className="p-3">
                      <Button variant="ghost"
                        type="button"
                        aria-pressed={branchExact}
                        onClick={() => onSelect({ type: "branch", id: branch.id })}
                        className={cn(
                          "mb-1 h-auto justify-start whitespace-normal rounded-none p-0 text-xs font-semibold",
                          branchExact ? "text-wire-accent" : "text-wire-ink"
                        )}
                      >
                        {branch.title}
                      </Button>
                      <div className="flex flex-wrap gap-1.5">
                        {items.map((item) => {
                          const itemLit = isItemLit(item.id);
                          const itemExact = isItemExact(item.id);
                          return (
                            <Button variant="ghost"
                              key={item.id}
                              type="button"
                              aria-pressed={itemExact}
                              onClick={() => onSelect({ type: "item", id: item.id })}
                              className={cn(
                                "h-auto whitespace-normal rounded-sm border px-2 py-1 text-left text-xs transition-colors",
                                resolved.isActive && itemLit
                                  ? "border-wire-accent bg-wire-accent-soft font-medium text-wire-ink"
                                  : "border-border bg-wire-canvas text-wire-muted",
                                !itemLit && "opacity-40"
                              )}
                            >
                              {item.label}
                            </Button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
                </div>
              </details>
            </div>
          );
        })}
      </div>
    </section>
  );
}