import { FEATURE_DEFINITIONS } from "../analysis-engine.js";

export const HUMAN_MAP_REGIONS = [
  {
    "id": "brain",
    "name": "脳",
    "focus": "理解・分析・記憶・判断・発想・計画",
    "feature_ids": [
      "information_finding",
      "deep_understanding",
      "application",
      "analysis",
      "ideation",
      "judgment",
      "planning",
      "planning_behavior",
      "foresight",
      "holistic_view",
      "depth_interest",
      "inquiry_motivation"
    ],
    "note": "理解や思考に関する比喩的な表示です。医学的・神経学的な評価ではありません。"
  },
  {
    "id": "eyes",
    "name": "目",
    "focus": "観察・気づき・情報への注目",
    "feature_ids": [
      "information_finding",
      "information_seeking_behavior",
      "focus_environment"
    ],
    "note": "視力や視覚機能を評価するものではありません。"
  },
  {
    "id": "ears",
    "name": "耳",
    "focus": "聞く・受け取る・相手の意図を理解する",
    "feature_ids": [
      "listening"
    ],
    "note": "聴覚機能ではなく、会話上の傾聴・理解を表す比喩です。"
  },
  {
    "id": "mouth_throat",
    "name": "口・喉",
    "focus": "表現・説明・伝達",
    "feature_ids": [
      "expression"
    ],
    "note": "発声や身体機能の評価ではありません。"
  },
  {
    "id": "chest_heart",
    "name": "胸・心臓周辺",
    "focus": "感情傾向・動機・価値観",
    "feature_ids": [
      "emotion_awareness",
      "emotion_regulation",
      "achievement_motivation",
      "growth_motivation",
      "inquiry_motivation",
      "creative_motivation",
      "autonomy_motivation",
      "contribution_motivation",
      "connection_motivation",
      "recognition_motivation",
      "authenticity_value",
      "integrity_value",
      "fairness_value",
      "freedom_value",
      "stability_value",
      "growth_value",
      "results_value",
      "social_meaning_value"
    ],
    "note": "感情・動機・価値観の比喩的な配置です。身体状態や心臓機能を示しません。"
  },
  {
    "id": "abdomen_torso",
    "name": "腹部・体幹",
    "focus": "欲求・安心・充足に関わる大切な状態",
    "feature_ids": [
      "security_need",
      "autonomy_need",
      "recognition_need",
      "connection_need",
      "growth_need",
      "utilization_need",
      "enjoyment_need",
      "boundary_need"
    ],
    "note": "欲求の強さを示します。現在満たされていないという意味ではありません。"
  },
  {
    "id": "shoulders",
    "name": "肩",
    "focus": "役割・責任・負荷との関係",
    "feature_ids": [
      "role_clarity_environment"
    ],
    "note": "現在の質問票では責任感そのものを直接測定していません。役割の明確さへの環境の好みだけを補助的に示します。"
  },
  {
    "id": "spine",
    "name": "背骨",
    "focus": "判断基準・主体性・一貫性",
    "feature_ids": [
      "authenticity_value",
      "integrity_value",
      "fairness_value",
      "freedom_value",
      "stability_value",
      "growth_value",
      "results_value",
      "social_meaning_value",
      "principle_consistency",
      "self_decision_behavior"
    ],
    "note": "価値観と実際の自己決定行動を分けて表示します。"
  },
  {
    "id": "arms",
    "name": "腕",
    "focus": "協力・調整・支援に関わる行動",
    "feature_ids": [
      "coordination",
      "collaboration_environment",
      "support_environment",
      "contribution_motivation",
      "connection_motivation"
    ],
    "note": "協力したい動機・環境の好みと、意見調整の能力は別々に扱います。"
  },
  {
    "id": "hands_fingers",
    "name": "手・指",
    "focus": "実行・創造・具体化",
    "feature_ids": [
      "execution",
      "application",
      "ideation",
      "action_behavior",
      "improvement_behavior"
    ],
    "note": "手先の器用さや運動機能を推定しません。"
  },
  {
    "id": "neural_network",
    "name": "神経ネットワーク",
    "focus": "自己調整・切り替え・感情への気づき",
    "feature_ids": [
      "emotion_awareness",
      "emotion_regulation",
      "openness_to_change",
      "switching_behavior",
      "improvement_behavior"
    ],
    "note": "注意機能や神経学的状態、精神健康を評価するものではありません。"
  },
  {
    "id": "skin_surface",
    "name": "皮膚・身体表面",
    "focus": "対人距離・境界・関わり方",
    "feature_ids": [
      "interpersonal_distance",
      "boundary_need",
      "distance_environment",
      "adaptability"
    ],
    "note": "感覚過敏や皮膚状態を推定しません。"
  },
  {
    "id": "legs_knees",
    "name": "脚・膝",
    "focus": "継続・再開・適応・習慣化",
    "feature_ids": [
      "execution",
      "action_behavior",
      "resumption_behavior",
      "improvement_behavior",
      "adaptability"
    ],
    "note": "習慣の継続力を直接確定するものではなく、行動回答から見える範囲に限ります。"
  },
  {
    "id": "feet",
    "name": "足",
    "focus": "行動の方向・挑戦・環境との接点",
    "feature_ids": [
      "achievement_motivation",
      "autonomy_motivation",
      "contribution_motivation",
      "challenge_environment",
      "autonomy_environment",
      "pace_environment",
      "initiative_behavior",
      "self_decision_behavior"
    ],
    "note": "人生の目的や天職を断定する表示ではありません。"
  }
];

export function buildHumanMap(analysis) {
  const featureById = new Map(analysis.features.map(feature => [feature.id, feature]));

  // 同じ特徴が複数部位に関連づけられている場合、その証拠を部位数で按分する。
  // これにより、同じ回答が複数部位の得点を重複して押し上げる影響を抑える。
  const regionUseCount = new Map();
  for (const region of HUMAN_MAP_REGIONS) {
    for (const featureId of new Set(region.feature_ids)) {
      regionUseCount.set(featureId, (regionUseCount.get(featureId) || 0) + 1);
    }
  }

  const scoredRegions = HUMAN_MAP_REGIONS.map((region, sourceIndex) => {
    const linked = [...new Set(region.feature_ids)]
      .map(id => featureById.get(id))
      .filter(Boolean);
    const usable = linked.filter(feature =>
      Number.isFinite(feature.strength) && feature.confidence !== "insufficient"
    );

    // 部位内で質問数の多い領域だけが得点を支配しないよう、まず領域別平均を算出し、
    // その後、回答根拠のある領域スコアを等しい比重で平均する。
    const byDomain = new Map();
    for (const feature of usable) {
      const domain = feature.domain || "other";
      if (!byDomain.has(domain)) byDomain.set(domain, []);
      byDomain.get(domain).push({
        feature,
        weight: 1 / (regionUseCount.get(feature.id) || 1)
      });
    }
    const domainResults = [...byDomain.values()].map(items => {
      const totalWeight = items.reduce((sum, item) => sum + item.weight, 0);
      const score = items.reduce((sum, item) => sum + item.feature.strength * item.weight, 0) / totalWeight;
      const squaredWeightSum = items.reduce((sum, item) => sum + item.weight ** 2, 0);
      const effectiveCount = squaredWeightSum > 0 ? totalWeight ** 2 / squaredWeightSum : 0;
      return {score, effectiveCount};
    });
    const rawScore = domainResults.length
      ? domainResults.reduce((sum, item) => sum + item.score, 0) / domainResults.length
      : null;
    // 実効証拠数は領域内の重複補正後の回答根拠を合算。未回答等は含めない。
    const effectiveEvidenceCount = domainResults.reduce((sum, item) => sum + item.effectiveCount, 0);
    const evidenceCount = new Set(usable.flatMap(feature =>
      (feature.evidence || [])
        .filter(item => item.status === "scored")
        .map(item => item.question_id)
    )).size;

    return {
      id: region.id,
      name: region.name,
      focus: region.focus,
      note: region.note,
      source_index: sourceIndex,
      score: rawScore === null ? null : Math.round(rawScore * 100) / 100,
      evidence_count: evidenceCount,
      effective_evidence_count: effectiveEvidenceCount,
      evidence_confidence: effectiveEvidenceCount >= 4 ? "consistent"
        : effectiveEvidenceCount >= 2 ? "multiple"
        : effectiveEvidenceCount > 0 ? "limited" : "insufficient",
      features: linked.map(feature => ({
        id: feature.id,
        name: feature.name,
        domain: feature.domain,
        strength: feature.strength,
        confidence: feature.confidence,
        status: feature.status,
        evidence: feature.evidence
      })),
      is_medical_assessment: false
    };
  }).filter(region => region.score !== null);

  // 得点を第一基準に順位づけ。同点時のみ、独立した回答根拠が多い部位を先にする。
  scoredRegions.sort((a, b) =>
    b.score - a.score ||
    b.effective_evidence_count - a.effective_evidence_count ||
    a.source_index - b.source_index
  );

  let previousScore = null;
  let previousRank = 0;
  scoredRegions.forEach((region, index) => {
    if (previousScore === null || region.score !== previousScore) previousRank = index + 1;
    region.rank = previousRank;
    previousScore = region.score;
  });
  const tieCounts = new Map();
  for (const region of scoredRegions) tieCounts.set(region.score, (tieCounts.get(region.score) || 0) + 1);

  // 根拠のある部位だけを返す。回答が不足している場合は、無理に3部位を作らない。
  return scoredRegions.slice(0, 3).map(region => ({
    ...region,
    rank_label: tieCounts.get(region.score) > 1 ? `同率${region.rank}位` : `第${region.rank}位`,
    display: region.score >= 3 ? "subtle" : "neutral"
  }));
}
