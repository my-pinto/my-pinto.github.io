export const DOMAIN_VISUAL_SPECS = [
  {
    "id": "ability",
    "name": "能力",
    "visual_form": "crystal_structure",
    "description": "実際に取り組めること・能力の自己評価",
    "interpretation": "能力項目は自己評価であり、客観的な技能証明とは区別します。"
  },
  {
    "id": "traits",
    "name": "性格・特性",
    "visual_form": "overlapping_glass_layers",
    "description": "考え方・感情・対人面に表れやすい傾向",
    "interpretation": "固定的な性格タイプにまとめず、場面による変化も残します。"
  },
  {
    "id": "motivation",
    "name": "動機",
    "visual_form": "inner_light",
    "description": "行動への意欲につながるもの",
    "interpretation": "意欲の強さは、実際に行動した頻度とは別に扱います。"
  },
  {
    "id": "needs",
    "name": "欲求",
    "visual_form": "hollow_sphere",
    "description": "大切にしたい状態や経験",
    "interpretation": "欲求の強さから、現在の不足・不満を推定しません。"
  },
  {
    "id": "values",
    "name": "価値観",
    "visual_form": "central_axis_crystal",
    "description": "選択や判断の基準として大切にすること",
    "interpretation": "複数の価値観が同時に強い場合も、無理に順位付けしません。"
  },
  {
    "id": "behavior",
    "name": "行動傾向",
    "visual_form": "interlocking_forms",
    "description": "直近3か月の実際の行動についての自己申告",
    "interpretation": "機会や状況の違いを考慮し、行動頻度だけで意志の強さを評価しません。"
  },
  {
    "id": "environment",
    "name": "環境適性",
    "visual_form": "architectural_space",
    "description": "好みやすい環境条件",
    "interpretation": "環境の好みと、その環境での実際の成果・適性は別に扱います。"
  }
];

export function buildDomainProfile(analysis) {
  const featureByDomain = new Map();
  for (const feature of analysis.features) {
    if (!featureByDomain.has(feature.domain)) featureByDomain.set(feature.domain, []);
    featureByDomain.get(feature.domain).push(feature);
  }
  return DOMAIN_VISUAL_SPECS.map(spec => {
    const features = featureByDomain.get(spec.id) || [];
    const evidenced = features.filter(feature => feature.strength !== null);
    return {
      ...spec,
      feature_count: features.length,
      evidenced_feature_count: evidenced.length,
      features: features.map(feature => ({
        id: feature.id,
        name: feature.name,
        strength: feature.strength,
        confidence: feature.confidence,
        status: feature.status,
        expression: feature.expression,
        conditions: feature.conditions,
        evidence: feature.evidence
      })),
      state: evidenced.length === 0 ? "insufficient"
        : evidenced.length === features.length ? "data_available" : "partially_available",
      // 異なる概念を平均した領域総合点は生成しない。
      aggregate_score: null
    };
  });
}
