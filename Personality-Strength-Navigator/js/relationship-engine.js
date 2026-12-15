import { RELATION_DEFINITIONS } from "./analysis-engine.js";

export function buildRelationshipMap(analysis) {
  const byId = new Map(analysis.features.map(feature => [feature.id, feature]));
  return RELATION_DEFINITIONS.map(([from,to,type,explanation]) => {
    const left = byId.get(from);
    const right = byId.get(to);
    const supported = left?.strength !== null && right?.strength !== null;
    return {
      from, to,
      status: !supported ? "unknown" : type === "supporting" ? "hypothesis" : type,
      visual: !supported ? "no-line" : type === "context" ? "branch" : "dotted",
      explanation
    };
  });
}
