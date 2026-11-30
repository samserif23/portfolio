export type ZoneId = "current" | "barriers" | "ideal";
export type BranchId =
  | "known-partners"
  | "search-experience"
  | "building-trust"
  | "finding-others"
  | "benefits"
  | "network-directory";
export type InsightId = "blind-spots" | "overwhelming-start" | "uncertainty-inaction";
export type PrincipleId = "interest-intention" | "people-over-tools" | "traction-action";

export interface NetworkZone {
  id: ZoneId;
  step: string;
  label: string;
  subtitle: string;
}

export interface FishboneItem {
  id: string;
  branchId: BranchId;
  zoneId: ZoneId;
  label: string;
  insightIds: InsightId[];
  principleIds: PrincipleId[];
}

export interface FishboneBranch {
  id: BranchId;
  zoneId: ZoneId;
  position: "top" | "bottom";
  title: string;
  lines: string[];
}

export interface ResearchInsight {
  id: InsightId;
  number: string;
  title: string;
  body: string;
  primaryPrincipleId: PrincipleId;
}

export interface DesignPrinciple {
  id: PrincipleId;
  number: string;
  title: string;
  emoji: string;
  body: string;
  primaryInsightId: InsightId;
}

export type ArtifactSelection =
  | { type: "zone"; id: ZoneId }
  | { type: "branch"; id: BranchId }
  | { type: "item"; id: string }
  | { type: "insight"; id: InsightId }
  | { type: "principle"; id: PrincipleId }
  | { type: "north-star" };

export interface ResolvedSelection {
  isActive: boolean;
  label: string;
  layerTag: string;
  zoneIds: Set<ZoneId>;
  branchIds: Set<BranchId>;
  itemIds: Set<string>;
  insightIds: Set<InsightId>;
  principleIds: Set<PrincipleId>;
  northStarActive: boolean;
}

export const NETWORK_ZONES: NetworkZone[] = [
  { id: "current", step: "01", label: "Current Network", subtitle: "Known Partners" },
  { id: "barriers", step: "02", label: "Networking Barriers", subtitle: "Finding Others + Building Trust" },
  { id: "ideal", step: "03", label: "Ideal Network", subtitle: "Benefits of Collaboration" },
];

export const FISHBONE_BRANCHES: FishboneBranch[] = [
  { id: "known-partners", zoneId: "current", position: "top", title: "Known Partners", lines: ["Known Partners"] },
  { id: "search-experience", zoneId: "current", position: "bottom", title: "Search Experience", lines: ["Search", "Experience"] },
  { id: "building-trust", zoneId: "barriers", position: "top", title: "Building Trust", lines: ["Building Trust"] },
  { id: "finding-others", zoneId: "barriers", position: "bottom", title: "Finding Others", lines: ["Finding Others"] },
  { id: "benefits", zoneId: "ideal", position: "top", title: "Benefits of collaboration", lines: ["Benefits of", "collaboration"] },
  { id: "network-directory", zoneId: "ideal", position: "bottom", title: "Network Directory", lines: ["Network", "Directory"] },
];

export const FISHBONE_ITEMS: FishboneItem[] = [
  { id: "kp-1", branchId: "known-partners", zoneId: "current", label: "Shared interest area", insightIds: ["overwhelming-start"], principleIds: ["people-over-tools"] },
  { id: "kp-2", branchId: "known-partners", zoneId: "current", label: "Working with referrals", insightIds: ["overwhelming-start", "uncertainty-inaction"], principleIds: ["people-over-tools"] },
  { id: "kp-3", branchId: "known-partners", zoneId: "current", label: "Working with known partners", insightIds: ["overwhelming-start"], principleIds: ["people-over-tools"] },
  { id: "se-1", branchId: "search-experience", zoneId: "current", label: "By Recent Grants", insightIds: ["overwhelming-start", "blind-spots"], principleIds: ["traction-action"] },
  { id: "se-2", branchId: "search-experience", zoneId: "current", label: "Location / Grant Audience", insightIds: ["overwhelming-start"], principleIds: ["people-over-tools"] },
  { id: "se-3", branchId: "search-experience", zoneId: "current", label: "By Grant Amount", insightIds: ["overwhelming-start"], principleIds: ["people-over-tools"] },
  { id: "bt-1", branchId: "building-trust", zoneId: "barriers", label: "Testimonials", insightIds: ["uncertainty-inaction"], principleIds: ["people-over-tools", "interest-intention"] },
  { id: "bt-2", branchId: "building-trust", zoneId: "barriers", label: "Years Active, Network Size", insightIds: ["uncertainty-inaction"], principleIds: ["interest-intention"] },
  { id: "bt-3", branchId: "building-trust", zoneId: "barriers", label: "Non-profit status / division of funds", insightIds: ["uncertainty-inaction"], principleIds: ["interest-intention"] },
  { id: "fo-1", branchId: "finding-others", zoneId: "barriers", label: "What are similar teams applying for?", insightIds: ["blind-spots", "uncertainty-inaction"], principleIds: ["traction-action", "interest-intention"] },
  { id: "fo-2", branchId: "finding-others", zoneId: "barriers", label: "Show interest on grant opportunity", insightIds: ["blind-spots", "uncertainty-inaction"], principleIds: ["interest-intention", "traction-action"] },
  { id: "fo-3", branchId: "finding-others", zoneId: "barriers", label: "Who recently won this grant?", insightIds: ["blind-spots", "overwhelming-start"], principleIds: ["traction-action", "people-over-tools"] },
  { id: "bc-1", branchId: "benefits", zoneId: "ideal", label: "Resource Sharing", insightIds: ["overwhelming-start"], principleIds: ["people-over-tools"] },
  { id: "bc-2", branchId: "benefits", zoneId: "ideal", label: "Hear about new opportunities", insightIds: ["blind-spots"], principleIds: ["traction-action"] },
  { id: "bc-3", branchId: "benefits", zoneId: "ideal", label: "More competitive applications", insightIds: ["overwhelming-start", "uncertainty-inaction"], principleIds: ["people-over-tools", "interest-intention"] },
  { id: "nd-1", branchId: "network-directory", zoneId: "ideal", label: "Team Roles and contact information", insightIds: ["blind-spots", "uncertainty-inaction"], principleIds: ["people-over-tools", "traction-action"] },
  { id: "nd-2", branchId: "network-directory", zoneId: "ideal", label: "Org Mission and Audience", insightIds: ["uncertainty-inaction"], principleIds: ["interest-intention", "people-over-tools"] },
  { id: "nd-3", branchId: "network-directory", zoneId: "ideal", label: "Past Grants Awarded", insightIds: ["blind-spots", "uncertainty-inaction"], principleIds: ["traction-action"] },
];

export const RESEARCH_INSIGHTS: ResearchInsight[] = [
  {
    id: "blind-spots",
    number: "01",
    title: "Blind Spots in the Network",
    body: "Coordinators had no visibility into who was applying for what, making it impossible to facilitate the right connections at the right time. Without this insight, even the best opportunities could go unnoticed.",
    primaryPrincipleId: "traction-action",
  },
  {
    id: "overwhelming-start",
    number: "02",
    title: "An Overwhelming Start",
    body: "For smaller or newer organizations, navigating the process felt like an uphill battle. They often struggled to find the expertise or support they needed.",
    primaryPrincipleId: "people-over-tools",
  },
  {
    id: "uncertainty-inaction",
    number: "03",
    title: "Uncertainty Breeds Inaction",
    body: "Teams were often unsure of who was available to partner with or whether a potential collaborator was a credible fit. This uncertainty led to siloed efforts, which resulted in missed deadlines and ultimately, missed funding opportunities.",
    primaryPrincipleId: "interest-intention",
  },
];

export const NORTH_STAR = {
  title: "North Star",
  statement:
    "“Supporting collaboration” inside the Federal Grant Finder is about finding and creating opportunities for collaboration through transparency.",
};

export const DESIGN_PRINCIPLES: DesignPrinciple[] = [
  {
    id: "interest-intention",
    number: "01",
    title: "Interest over Intention",
    emoji: "🚀",
    body: "The first step to successful collaboration is showcasing interest early, long before the commitment stage. The goal isn’t only tracking applications; it’s about opening doors to new connections that could lead to stronger partnerships.",
    primaryInsightId: "uncertainty-inaction",
  },
  {
    id: "people-over-tools",
    number: "02",
    title: "People over Tools",
    emoji: "🤝",
    body: "A tool alone doesn’t create collaboration—people do. To foster meaningful connections, we focused on making the platform feel more human, surfacing partners who could actively support and strengthen applications.",
    primaryInsightId: "overwhelming-start",
  },
  {
    id: "traction-action",
    number: "03",
    title: "Traction leads to action",
    emoji: "📊",
    body: "Grant coordinators need the right data at the right time to spot collaboration opportunities and rally support. By making information transparent and accessible, we fueled momentum and helped teams act before deadlines passed.",
    primaryInsightId: "blind-spots",
  },
];

export function isSameSelection(a: ArtifactSelection | null, b: ArtifactSelection | null): boolean {
  if (!a || !b || a.type !== b.type) return false;
  if (a.type === "north-star" && b.type === "north-star") return true;
  return "id" in a && "id" in b && a.id === b.id;
}

export function resolveArtifactSelection(selection: ArtifactSelection | null): ResolvedSelection {
  const zoneIds = new Set<ZoneId>();
  const branchIds = new Set<BranchId>();
  const itemIds = new Set<string>();
  const insightIds = new Set<InsightId>();
  const principleIds = new Set<PrincipleId>();

  if (!selection) {
    return { isActive: false, label: "", layerTag: "", zoneIds, branchIds, itemIds, insightIds, principleIds, northStarActive: false };
  }

  if (selection.type === "north-star") {
    NETWORK_ZONES.forEach((z) => zoneIds.add(z.id));
    FISHBONE_BRANCHES.forEach((b) => branchIds.add(b.id));
    FISHBONE_ITEMS.forEach((i) => itemIds.add(i.id));
    RESEARCH_INSIGHTS.forEach((ins) => insightIds.add(ins.id));
    DESIGN_PRINCIPLES.forEach((p) => principleIds.add(p.id));
    return { isActive: true, label: NORTH_STAR.title, layerTag: "LAYER 03 · NORTH STAR", zoneIds, branchIds, itemIds, insightIds, principleIds, northStarActive: true };
  }

  if (selection.type === "zone") {
    const zone = NETWORK_ZONES.find((z) => z.id === selection.id);
    zoneIds.add(selection.id);
    FISHBONE_BRANCHES.filter((b) => b.zoneId === selection.id).forEach((b) => branchIds.add(b.id));
    FISHBONE_ITEMS.filter((i) => i.zoneId === selection.id).forEach((i) => {
      itemIds.add(i.id);
      i.insightIds.forEach((id) => insightIds.add(id));
      i.principleIds.forEach((id) => principleIds.add(id));
    });
    return { isActive: true, label: zone?.label ?? selection.id, layerTag: "LAYER 01 · NETWORK LEVEL", zoneIds, branchIds, itemIds, insightIds, principleIds, northStarActive: true };
  }

  if (selection.type === "branch") {
    const branch = FISHBONE_BRANCHES.find((b) => b.id === selection.id);
    if (branch) zoneIds.add(branch.zoneId);
    branchIds.add(selection.id);
    FISHBONE_ITEMS.filter((i) => i.branchId === selection.id).forEach((i) => {
      itemIds.add(i.id);
      i.insightIds.forEach((id) => insightIds.add(id));
      i.principleIds.forEach((id) => principleIds.add(id));
    });
    return { isActive: true, label: branch?.title ?? selection.id, layerTag: "LAYER 01 · FISHBONE BRANCH", zoneIds, branchIds, itemIds, insightIds, principleIds, northStarActive: true };
  }

  if (selection.type === "item") {
    const item = FISHBONE_ITEMS.find((i) => i.id === selection.id);
    if (item) {
      zoneIds.add(item.zoneId);
      branchIds.add(item.branchId);
      itemIds.add(item.id);
      item.insightIds.forEach((id) => insightIds.add(id));
      item.principleIds.forEach((id) => principleIds.add(id));
    }
    return { isActive: true, label: item?.label ?? selection.id, layerTag: "LAYER 01 · RESEARCH SIGNAL", zoneIds, branchIds, itemIds, insightIds, principleIds, northStarActive: true };
  }

  if (selection.type === "insight") {
    const insight = RESEARCH_INSIGHTS.find((ins) => ins.id === selection.id);
    insightIds.add(selection.id);
    if (insight) principleIds.add(insight.primaryPrincipleId);
    FISHBONE_ITEMS.filter((i) => i.insightIds.includes(selection.id)).forEach((i) => {
      itemIds.add(i.id);
      branchIds.add(i.branchId);
      zoneIds.add(i.zoneId);
    });
    return { isActive: true, label: insight?.title ?? selection.id, layerTag: "LAYER 02 · INSIGHT", zoneIds, branchIds, itemIds, insightIds, principleIds, northStarActive: true };
  }

  const principle = DESIGN_PRINCIPLES.find((p) => p.id === selection.id);
  principleIds.add(selection.id);
  if (principle) insightIds.add(principle.primaryInsightId);
  FISHBONE_ITEMS.filter((i) => i.principleIds.includes(selection.id)).forEach((i) => {
    itemIds.add(i.id);
    branchIds.add(i.branchId);
    zoneIds.add(i.zoneId);
  });
  return { isActive: true, label: principle?.title ?? selection.id, layerTag: "LAYER 03 · DESIGN PRINCIPLE", zoneIds, branchIds, itemIds, insightIds, principleIds, northStarActive: true };
}