import { FEATURE_DEFINITIONS, QUESTION_FEATURE_MAP } from "./analysis-engine.js";

export function summarizeEvidence(analysis) {
  return analysis.features.map(feature => ({
    feature_id: feature.id,
    feature_name: feature.name,
    confidence: feature.confidence,
    evidence_count: feature.evidence.length,
    scored_evidence_count: feature.evidence.filter(x => x.status === "scored").length,
    non_scored_statuses: [...new Set(feature.evidence.filter(x => x.status !== "scored").map(x => x.status))],
    status: feature.status
  }));
}
