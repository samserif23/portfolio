import { ArrowDown, Compass } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DESIGN_PRINCIPLES,
  NORTH_STAR,
  RESEARCH_INSIGHTS,
  type ArtifactSelection,
  type ResolvedSelection,
} from "@/data/research-artifact";
import { cn } from "@/lib/utils";

interface InsightsAndPrinciplesProps {
  resolved: ResolvedSelection;
  selection: ArtifactSelection | null;
  onSelect: (next: ArtifactSelection) => void;
}

// Keep the full research wording in the source; these are the skim-level takeaways.
const INSIGHT_SUMMARIES = {
  "blind-spots": "Coordinators couldn’t see who was applying for what, so valuable connections went unnoticed.",
  "overwhelming-start": "Smaller and newer organizations struggled to find the expertise and support to get started.",
  "uncertainty-inaction": "Unclear availability and credibility kept teams siloed, costing deadlines and funding.",
};
const PRINCIPLE_SUMMARIES = {
  "interest-intention": "Surface interest early, before commitment, to open the door to partnerships.",
  "people-over-tools": "Bring credible, supportive partners into view—not just more tools.",
  "traction-action": "Make timely application data visible so coordinators can rally support before deadlines.",
};

export function InsightsAndPrinciples({ resolved, selection, onSelect }: InsightsAndPrinciplesProps) {
  const selectedInsight = selection?.type === "insight"
    ? RESEARCH_INSIGHTS.find((insight) => insight.id === selection.id)
    : undefined;
  const selectedPrinciple = selection?.type === "principle"
    ? DESIGN_PRINCIPLES.find((principle) => principle.id === selection.id)
    : undefined;
  // Align each design response with its primary insight for a direct visual read.
  const orderedPrinciples = RESEARCH_INSIGHTS.flatMap((insight) => {
    const principle = DESIGN_PRINCIPLES.find((item) => item.id === insight.primaryPrincipleId);
    return principle ? [principle] : [];
  });

  return (
    <div>
      <div aria-hidden="true" className="hidden h-4 grid-cols-3 md:grid">
        {RESEARCH_INSIGHTS.map((insight) => (
          <div key={insight.id} className="flex justify-center">
            <span className={cn("border-l border-dashed border-wire-line", resolved.isActive && resolved.insightIds.has(insight.id) && "border-solid border-wire-accent")} />
          </div>
        ))}
      </div>

      <section aria-label="Layer 02: Research Insights" className="mt-3 border-y border-border bg-wire-surface md:mt-0">
        <h2 className="border-b border-border px-4 py-2 font-mono text-[11px] font-medium text-wire-muted uppercase">
          02 · Research insights
        </h2>
        <div className="grid divide-y divide-border md:grid-cols-3 md:divide-x md:divide-y-0">
          {RESEARCH_INSIGHTS.map((insight) => {
            const lit = !resolved.isActive || resolved.insightIds.has(insight.id);
            const exact = selectedInsight?.id === insight.id;
            return (
              <Button
                key={insight.id}
                variant="ghost"
                aria-pressed={exact}
                onClick={() => onSelect({ type: "insight", id: insight.id })}
                className={cn(
                  "h-auto min-h-32 flex-col items-start justify-start gap-1.5 whitespace-normal rounded-none px-4 py-3 text-left hover:bg-wire-accent-soft/45",
                  resolved.isActive && lit && "bg-wire-accent-soft/65",
                  exact && "ring-1 ring-inset ring-wire-accent",
                  !lit && "opacity-35",
                )}
              >
                <span className="font-mono text-[10px] text-wire-muted">{insight.number}</span>
                <span className={cn("text-base font-semibold", resolved.isActive && lit ? "text-wire-accent" : "text-wire-ink")}>{insight.title}</span>
                <span className="text-sm font-normal leading-5 text-wire-muted">{INSIGHT_SUMMARIES[insight.id]}</span>
              </Button>
            );
          })}
        </div>
        {selectedInsight && (
          <div className="border-t border-border px-4 py-3 text-sm leading-5 text-wire-muted">
            <span className="font-semibold text-wire-ink">{selectedInsight.title} · </span>{selectedInsight.body}
          </div>
        )}
      </section>

      <div aria-hidden="true" className="hidden h-6 grid-cols-3 md:grid">
        {RESEARCH_INSIGHTS.map((insight) => (
          <div key={insight.id} className="flex items-center justify-center">
            <ArrowDown className={cn("size-4 text-wire-line", resolved.isActive && resolved.insightIds.has(insight.id) && "text-wire-accent")} />
          </div>
        ))}
      </div>

      <section aria-label="Layer 03: North Star and Guiding Design Principles" className="mt-3 border-y border-border bg-wire-surface md:mt-0">
        <h2 className="border-b border-border px-4 py-2 font-mono text-[11px] font-medium text-wire-muted uppercase">
          03 · Design principles
        </h2>
        <Button
          variant="ghost"
          aria-pressed={selection?.type === "north-star"}
          aria-label={`North Star: ${NORTH_STAR.statement}`}
          onClick={() => onSelect({ type: "north-star" })}
          className={cn(
            "flex h-auto w-full items-start justify-start gap-3 whitespace-normal rounded-none border-b border-border px-4 py-3 text-left hover:bg-wire-accent-soft/45",
            resolved.northStarActive && "bg-wire-accent-soft/50",
            selection?.type === "north-star" && "ring-1 ring-inset ring-wire-accent",
          )}
        >
          <Compass className="mt-0.5 text-wire-accent" aria-hidden="true" />
          <span>
            <span className="block font-mono text-[10px] font-medium text-wire-accent uppercase">{NORTH_STAR.title}</span>
            <span className="mt-1 block text-base font-medium leading-6 text-wire-ink">Create opportunities for collaboration through transparency.</span>
            {selection?.type === "north-star" && <span className="mt-2 block text-sm font-normal leading-5 text-wire-muted">{NORTH_STAR.statement}</span>}
          </span>
        </Button>
        <div className="grid divide-y divide-border md:grid-cols-3 md:divide-x md:divide-y-0">
          {orderedPrinciples.map((principle) => {
            const lit = !resolved.isActive || resolved.principleIds.has(principle.id);
            const exact = selectedPrinciple?.id === principle.id;
            return (
              <Button
                key={principle.id}
                variant="ghost"
                aria-pressed={exact}
                onClick={() => onSelect({ type: "principle", id: principle.id })}
                className={cn(
                  "h-auto min-h-28 flex-col items-start justify-start gap-1.5 whitespace-normal rounded-none px-4 py-3 text-left hover:bg-wire-accent-soft/45",
                  resolved.isActive && lit && "bg-wire-accent-soft/65",
                  exact && "ring-1 ring-inset ring-wire-accent",
                  !lit && "opacity-35",
                )}
              >
                <span className={cn("text-base font-semibold", resolved.isActive && lit ? "text-wire-accent" : "text-wire-ink")}>{principle.title}</span>
                <span className="text-sm font-normal leading-5 text-wire-muted">{PRINCIPLE_SUMMARIES[principle.id]}</span>
              </Button>
            );
          })}
        </div>
        {selectedPrinciple && (
          <div className="border-t border-border px-4 py-3 text-sm leading-5 text-wire-muted">
            <span className="font-semibold text-wire-ink">{selectedPrinciple.title} · </span>{selectedPrinciple.body}
          </div>
        )}
      </section>
    </div>
  );
}
