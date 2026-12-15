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
      "information_seeking_behavior"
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
  return HUMAN_MAP_REGIONS.map(region => {
    const linked = region.feature_ids.map(id => featureById.get(id)).filter(Boolean);
    const usable = linked.filter(feature => feature.strength !== null && feature.confidence !== "insufficient");
    const strongest = usable.length ? Math.max(...usable.map(feature => feature.strength)) : null;
    // 別々の特徴IDを「独立した証拠」と誤認しない。
    // 現在の質問票は各特徴につき原則1問のため、確信度は保守的に扱う。
    const confidence = usable.length === 0 ? "insufficient" : "limited";
    // 部位全体の点数は作らない。構成特徴のうち根拠のあるものだけを返す。
    return {
      id: region.id,
      name: region.name,
      focus: region.focus,
      note: region.note,
      features: linked.map(feature => ({
        id: feature.id,
        name: feature.name,
        strength: feature.strength,
        confidence: feature.confidence,
        status: feature.status,
        evidence: feature.evidence
      })),
      // 単一質問の自己回答だけでは「明確」「顕著」にしない。
      // 反応の強さが高い場合も、現段階では可能性を示す控えめな点灯に限定。
      display: usable.length === 0 ? "neutral"
        : strongest >= 3 ? "subtle"
        : "neutral",
      evidence_confidence: confidence,
      is_medical_assessment: false
    };
  });
}
