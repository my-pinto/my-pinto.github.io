import { QUESTIONS } from "./questions.js";

export const FEATURE_DEFINITIONS = {
  "information_finding": {
    "id": "information_finding",
    "name": "情報の要点把握",
    "domain": "ability",
    "description": "情報の中から重要点を見つけ、必要な情報を選び取る傾向。"
  },
  "deep_understanding": {
    "id": "deep_understanding",
    "name": "背景・構造の理解",
    "domain": "ability",
    "description": "表面だけでなく背景や仕組みまで理解しようとする傾向。"
  },
  "application": {
    "id": "application",
    "name": "知識・方法の応用",
    "domain": "ability",
    "description": "理解した知識や方法を別の場面で活用する傾向。"
  },
  "analysis": {
    "id": "analysis",
    "name": "分析・要素分解",
    "domain": "ability",
    "description": "複雑な事柄を要素や原因に分けて整理する傾向。"
  },
  "ideation": {
    "id": "ideation",
    "name": "発想・新しい解決策",
    "domain": "ability",
    "description": "既存の方法にとらわれず新しい案を考える傾向。"
  },
  "judgment": {
    "id": "judgment",
    "name": "比較・判断",
    "domain": "ability",
    "description": "複数の選択肢を比較し判断する傾向。"
  },
  "planning": {
    "id": "planning",
    "name": "計画・優先順位",
    "domain": "ability",
    "description": "目標に向けた手順や優先順位を組み立てる傾向。"
  },
  "execution": {
    "id": "execution",
    "name": "具体化・実行",
    "domain": "ability",
    "description": "考えたことを具体的な作業や行動に移す傾向。"
  },
  "listening": {
    "id": "listening",
    "name": "傾聴・意図理解",
    "domain": "ability",
    "description": "相手の話を聞き、意図や内容を理解する力。"
  },
  "expression": {
    "id": "expression",
    "name": "説明・表現",
    "domain": "ability",
    "description": "自分の考えや意図を相手に伝える力。"
  },
  "coordination": {
    "id": "coordination",
    "name": "意見調整",
    "domain": "ability",
    "description": "異なる意見を踏まえて調整する力。"
  },
  "emotion_regulation": {
    "id": "emotion_regulation",
    "name": "感情への気づきと調整",
    "domain": "ability",
    "description": "感情の変化に気づき、状態や行動を調整する傾向。"
  },
  "holistic_view": {
    "id": "holistic_view",
    "name": "全体のつながりへの注目",
    "domain": "traits",
    "description": "個別情報だけでなく全体の関係にも目が向く傾向。"
  },
  "emotion_awareness": {
    "id": "emotion_awareness",
    "name": "感情への気づき",
    "domain": "traits",
    "description": "自分の感情の変化を認識しやすい傾向。"
  },
  "interpersonal_distance": {
    "id": "interpersonal_distance",
    "name": "対人距離の調整意識",
    "domain": "traits",
    "description": "人との距離感や心地よい関わり方を意識する傾向。"
  },
  "foresight": {
    "id": "foresight",
    "name": "見通しを持ちたい傾向",
    "domain": "traits",
    "description": "始める前にある程度の見通しを立てたい傾向。"
  },
  "principle_consistency": {
    "id": "principle_consistency",
    "name": "判断基準の一貫性",
    "domain": "traits",
    "description": "状況が変わっても大切な判断基準を保とうとする傾向。"
  },
  "openness_to_change": {
    "id": "openness_to_change",
    "name": "変化への関心",
    "domain": "traits",
    "description": "新しい方法や変化に関心が向きやすい傾向。"
  },
  "depth_interest": {
    "id": "depth_interest",
    "name": "深く掘り下げる傾向",
    "domain": "traits",
    "description": "興味を持ったことを納得するまで考え続ける傾向。"
  },
  "adaptability": {
    "id": "adaptability",
    "name": "場面に応じた調整",
    "domain": "traits",
    "description": "相手や場面に応じて振る舞いを調整する傾向。"
  },
  "achievement_motivation": {
    "id": "achievement_motivation",
    "name": "成果・達成への動機",
    "domain": "motivation",
    "description": "目標達成や目に見える成果が意欲につながる傾向。"
  },
  "growth_motivation": {
    "id": "growth_motivation",
    "name": "成長・学習への動機",
    "domain": "motivation",
    "description": "知識や技術の習得、成長実感が意欲につながる傾向。"
  },
  "inquiry_motivation": {
    "id": "inquiry_motivation",
    "name": "探究・理解への動機",
    "domain": "motivation",
    "description": "疑問の解決や仕組みの理解が意欲につながる傾向。"
  },
  "creative_motivation": {
    "id": "creative_motivation",
    "name": "創造・創作への動機",
    "domain": "motivation",
    "description": "アイデアを形にし、新しいものを生むことが意欲につながる傾向。"
  },
  "autonomy_motivation": {
    "id": "autonomy_motivation",
    "name": "自律・選択への動機",
    "domain": "motivation",
    "description": "自分で方法や進め方を選べることが意欲につながる傾向。"
  },
  "contribution_motivation": {
    "id": "contribution_motivation",
    "name": "貢献への動機",
    "domain": "motivation",
    "description": "自分の行動が誰かの役に立つことが意欲につながる傾向。"
  },
  "connection_motivation": {
    "id": "connection_motivation",
    "name": "交流・協力への動機",
    "domain": "motivation",
    "description": "人との交流や協力が意欲につながる傾向。"
  },
  "recognition_motivation": {
    "id": "recognition_motivation",
    "name": "承認への動機",
    "domain": "motivation",
    "description": "努力や成果を認められることが意欲につながる傾向。"
  },
  "security_need": {
    "id": "security_need",
    "name": "安心・見通しへの欲求",
    "domain": "needs",
    "description": "安心感や見通しのある状態を大切にしたい傾向。"
  },
  "autonomy_need": {
    "id": "autonomy_need",
    "name": "自分で選べる余地への欲求",
    "domain": "needs",
    "description": "自分の意思で選択できる余地を大切にしたい傾向。"
  },
  "recognition_need": {
    "id": "recognition_need",
    "name": "承認・尊重への欲求",
    "domain": "needs",
    "description": "存在や努力を認めてもらうことを大切にしたい傾向。"
  },
  "connection_need": {
    "id": "connection_need",
    "name": "信頼関係への欲求",
    "domain": "needs",
    "description": "信頼できる人とのつながりを大切にしたい傾向。"
  },
  "growth_need": {
    "id": "growth_need",
    "name": "成長機会への欲求",
    "domain": "needs",
    "description": "知識や能力を高める機会を大切にしたい傾向。"
  },
  "utilization_need": {
    "id": "utilization_need",
    "name": "能力活用機会への欲求",
    "domain": "needs",
    "description": "自分の得意なことを実際に活用する機会を大切にしたい傾向。"
  },
  "enjoyment_need": {
    "id": "enjoyment_need",
    "name": "楽しさ・充実への欲求",
    "domain": "needs",
    "description": "楽しさや充実感のある時間を大切にしたい傾向。"
  },
  "boundary_need": {
    "id": "boundary_need",
    "name": "個人領域・境界への欲求",
    "domain": "needs",
    "description": "自分の考えや個人的領域を尊重されることを大切にしたい傾向。"
  },
  "authenticity_value": {
    "id": "authenticity_value",
    "name": "本心・信念との一致",
    "domain": "values",
    "description": "自分の本心や信念に沿って選ぶことを重視する傾向。"
  },
  "integrity_value": {
    "id": "integrity_value",
    "name": "誠実さ・正直さ",
    "domain": "values",
    "description": "利益よりも誠実さや正直さを守ることを重視する傾向。"
  },
  "fairness_value": {
    "id": "fairness_value",
    "name": "公平さ",
    "domain": "values",
    "description": "自分に都合がよいかにかかわらず公平であることを重視する傾向。"
  },
  "freedom_value": {
    "id": "freedom_value",
    "name": "選択の自由",
    "domain": "values",
    "description": "他人に決められるより自分で選ぶことを重視する傾向。"
  },
  "stability_value": {
    "id": "stability_value",
    "name": "安定・継続",
    "domain": "values",
    "description": "大きな変化より安定して継続できる状態を重視する傾向。"
  },
  "growth_value": {
    "id": "growth_value",
    "name": "学び・成長",
    "domain": "values",
    "description": "現状維持より学びや成長につながる選択を重視する傾向。"
  },
  "results_value": {
    "id": "results_value",
    "name": "成果",
    "domain": "values",
    "description": "過程だけでなく最終的な成果を重視する傾向。"
  },
  "social_meaning_value": {
    "id": "social_meaning_value",
    "name": "社会・周囲への意味",
    "domain": "values",
    "description": "自分の利益だけでなく社会や周囲にとっての意味を考える傾向。"
  },
  "initiative_behavior": {
    "id": "initiative_behavior",
    "name": "自発的な着手",
    "domain": "behavior",
    "description": "必要だと感じたことに自分から着手した実際の行動。"
  },
  "self_decision_behavior": {
    "id": "self_decision_behavior",
    "name": "自分で決める行動",
    "domain": "behavior",
    "description": "選択場面で自分の判断を行った実際の行動。"
  },
  "planning_behavior": {
    "id": "planning_behavior",
    "name": "手順・優先順位の整理行動",
    "domain": "behavior",
    "description": "手順や優先順位を書き出すなどの実際の行動。"
  },
  "information_seeking_behavior": {
    "id": "information_seeking_behavior",
    "name": "情報を調べる行動",
    "domain": "behavior",
    "description": "必要な情報を自分から調べたり確認したりした実際の行動。"
  },
  "action_behavior": {
    "id": "action_behavior",
    "name": "作業への着手行動",
    "domain": "behavior",
    "description": "決めたことを実際の作業や行動に移した経験。"
  },
  "switching_behavior": {
    "id": "switching_behavior",
    "name": "作業の切り替え行動",
    "domain": "behavior",
    "description": "複数作業の状況に応じて対象を切り替えた経験。"
  },
  "resumption_behavior": {
    "id": "resumption_behavior",
    "name": "中断後の再開行動",
    "domain": "behavior",
    "description": "中断したことに再び取り組んだ経験。"
  },
  "improvement_behavior": {
    "id": "improvement_behavior",
    "name": "振り返り・改善行動",
    "domain": "behavior",
    "description": "うまくいかなかった原因を振り返り方法を変えた経験。"
  },
  "focus_environment": {
    "id": "focus_environment",
    "name": "集中できる環境の好み",
    "domain": "environment",
    "description": "話しかけられず集中できる時間を好む傾向。"
  },
  "collaboration_environment": {
    "id": "collaboration_environment",
    "name": "協力できる環境の好み",
    "domain": "environment",
    "description": "意見を出し合い協力して進める環境を好む傾向。"
  },
  "autonomy_environment": {
    "id": "autonomy_environment",
    "name": "裁量のある環境の好み",
    "domain": "environment",
    "description": "進め方を自分で決められる環境を好む傾向。"
  },
  "role_clarity_environment": {
    "id": "role_clarity_environment",
    "name": "役割が明確な環境の好み",
    "domain": "environment",
    "description": "役割や担当範囲が明確な環境を好む傾向。"
  },
  "support_environment": {
    "id": "support_environment",
    "name": "相談・支援がある環境の好み",
    "domain": "environment",
    "description": "困ったときに相談や支援を受けられる環境を好む傾向。"
  },
  "challenge_environment": {
    "id": "challenge_environment",
    "name": "挑戦・成長できる環境の好み",
    "domain": "environment",
    "description": "少し難しい課題や新しい挑戦がある環境を好む傾向。"
  },
  "pace_environment": {
    "id": "pace_environment",
    "name": "自分のペースで進める環境の好み",
    "domain": "environment",
    "description": "周囲に合わせず自分のペースで進める環境を好む傾向。"
  },
  "distance_environment": {
    "id": "distance_environment",
    "name": "対人距離を調整できる環境の好み",
    "domain": "environment",
    "description": "人との関わり方や距離感を調整できる環境を好む傾向."
  }
};
export const QUESTION_FEATURE_MAP = {
  "A01": [
    "information_finding",
    "A01",
    "ability_core"
  ],
  "A02": [
    "deep_understanding",
    "A02",
    "ability_core"
  ],
  "A03": [
    "application",
    "A03",
    "ability_core"
  ],
  "A04": [
    "analysis",
    "A04",
    "ability_core"
  ],
  "A05": [
    "ideation",
    "A05",
    "ability_core"
  ],
  "A06": [
    "judgment",
    "A06",
    "ability_core"
  ],
  "A07": [
    "planning",
    "A07",
    "ability_core"
  ],
  "A08": [
    "execution",
    "A08",
    "ability_core"
  ],
  "X01": [
    "listening",
    "X01",
    "communication"
  ],
  "X02": [
    "expression",
    "X02",
    "communication"
  ],
  "X03": [
    "coordination",
    "X03",
    "communication"
  ],
  "X04": [
    "emotion_regulation",
    "X04",
    "self_regulation"
  ],
  "T01": [
    "holistic_view",
    "T01",
    "cognitive_style"
  ],
  "T02": [
    "emotion_awareness",
    "T02",
    "emotional_style"
  ],
  "T03": [
    "interpersonal_distance",
    "T03",
    "interpersonal_style"
  ],
  "T04": [
    "foresight",
    "T04",
    "planning_style"
  ],
  "T05": [
    "principle_consistency",
    "T05",
    "value_style"
  ],
  "T06": [
    "openness_to_change",
    "T06",
    "change_style"
  ],
  "T07": [
    "depth_interest",
    "T07",
    "cognitive_style"
  ],
  "T08": [
    "adaptability",
    "T08",
    "interpersonal_style"
  ],
  "M01": [
    "achievement_motivation",
    "M01",
    "motivation"
  ],
  "M02": [
    "growth_motivation",
    "M02",
    "motivation"
  ],
  "M03": [
    "inquiry_motivation",
    "M03",
    "motivation"
  ],
  "M04": [
    "creative_motivation",
    "M04",
    "motivation"
  ],
  "M05": [
    "autonomy_motivation",
    "M05",
    "motivation"
  ],
  "M06": [
    "contribution_motivation",
    "M06",
    "motivation"
  ],
  "M07": [
    "connection_motivation",
    "M07",
    "motivation"
  ],
  "M08": [
    "recognition_motivation",
    "M08",
    "motivation"
  ],
  "N01": [
    "security_need",
    "N01",
    "needs"
  ],
  "N02": [
    "autonomy_need",
    "N02",
    "needs"
  ],
  "N03": [
    "recognition_need",
    "N03",
    "needs"
  ],
  "N04": [
    "connection_need",
    "N04",
    "needs"
  ],
  "N05": [
    "growth_need",
    "N05",
    "needs"
  ],
  "N06": [
    "utilization_need",
    "N06",
    "needs"
  ],
  "N07": [
    "enjoyment_need",
    "N07",
    "needs"
  ],
  "N08": [
    "boundary_need",
    "N08",
    "needs"
  ],
  "V01": [
    "authenticity_value",
    "V01",
    "values"
  ],
  "V02": [
    "integrity_value",
    "V02",
    "values"
  ],
  "V03": [
    "fairness_value",
    "V03",
    "values"
  ],
  "V04": [
    "freedom_value",
    "V04",
    "values"
  ],
  "V05": [
    "stability_value",
    "V05",
    "values"
  ],
  "V06": [
    "growth_value",
    "V06",
    "values"
  ],
  "V07": [
    "results_value",
    "V07",
    "values"
  ],
  "V08": [
    "social_meaning_value",
    "V08",
    "values"
  ],
  "BH01": [
    "initiative_behavior",
    "BH01",
    "recent_behavior"
  ],
  "BH02": [
    "self_decision_behavior",
    "BH02",
    "recent_behavior"
  ],
  "BH03": [
    "planning_behavior",
    "BH03",
    "recent_behavior"
  ],
  "BH04": [
    "information_seeking_behavior",
    "BH04",
    "recent_behavior"
  ],
  "BH05": [
    "action_behavior",
    "BH05",
    "recent_behavior"
  ],
  "BH06": [
    "switching_behavior",
    "BH06",
    "recent_behavior"
  ],
  "BH07": [
    "resumption_behavior",
    "BH07",
    "recent_behavior"
  ],
  "BH08": [
    "improvement_behavior",
    "BH08",
    "recent_behavior"
  ],
  "EF01": [
    "focus_environment",
    "EF01",
    "environment_preference"
  ],
  "EF02": [
    "collaboration_environment",
    "EF02",
    "environment_preference"
  ],
  "EF03": [
    "autonomy_environment",
    "EF03",
    "environment_preference"
  ],
  "EF04": [
    "role_clarity_environment",
    "EF04",
    "environment_preference"
  ],
  "EF05": [
    "support_environment",
    "EF05",
    "environment_preference"
  ],
  "EF06": [
    "challenge_environment",
    "EF06",
    "environment_preference"
  ],
  "EF07": [
    "pace_environment",
    "EF07",
    "environment_preference"
  ],
  "EF08": [
    "distance_environment",
    "EF08",
    "environment_preference"
  ]
};
export const RELATION_DEFINITIONS = [
  [
    "planning",
    "foresight",
    "conditional",
    "計画を立てる能力と、事前に見通しを持ちたい傾向は関連する可能性があります。能力と好みは別の要素です。"
  ],
  [
    "execution",
    "action_behavior",
    "supporting",
    "実行に関する自己評価と、直近の着手行動を別の視点から照合できます。"
  ],
  [
    "listening",
    "collaboration_environment",
    "context",
    "聞く力と協力環境の好みは異なる概念です。好みだけで協働能力は判断しません。"
  ],
  [
    "autonomy_motivation",
    "autonomy_need",
    "supporting",
    "自分で進めることへの動機と、自分で選べる余地への欲求を比較できます。"
  ],
  [
    "growth_motivation",
    "growth_need",
    "supporting",
    "成長が意欲につながることと、成長機会を求めることを別々に確認します。"
  ],
  [
    "security_need",
    "stability_value",
    "context",
    "安心できる状態への欲求と、安定を重視する価値観は重なる場合がありますが同一ではありません。"
  ],
  [
    "emotion_awareness",
    "emotion_regulation",
    "context",
    "感情への気づきと感情を調整する力は異なるため、同一視しません。"
  ],
  [
    "coordination",
    "connection_motivation",
    "context",
    "意見調整の能力と交流・協力への動機は別の要素です。"
  ],
  [
    "planning_behavior",
    "planning",
    "supporting",
    "計画に関する能力自己評価と、直近の整理行動を照合できます。"
  ],
  [
    "information_seeking_behavior",
    "information_finding",
    "supporting",
    "情報を探す実際の行動と、要点を見つける能力自己評価を照合できます。"
  ],
  [
    "improvement_behavior",
    "application",
    "hypothesis",
    "改善行動と知識応用の関連は仮説にとどめ、追加の具体例が必要です。"
  ],
  [
    "focus_environment",
    "pace_environment",
    "context",
    "集中できる環境と自分のペースで進める環境は、両立する場合も異なる場合もあります。"
  ]
];

const VALID_STATUSES = new Set(["scored","no_experience","no_opportunity","uncertain","context_dependent","declined"]);
const clamp = (n,min,max) => Math.max(min,Math.min(max,n));

function normalizeAnswer(raw) {
  if (typeof raw === "number" && Number.isFinite(raw)) return raw >= 0 && raw <= 4 ? {status:"scored",value:raw} : null;
  if (!raw || typeof raw !== "object" || !VALID_STATUSES.has(raw.status)) return null;
  if (raw.status === "scored" && Number.isInteger(raw.value) && raw.value >= 0 && raw.value <= 4) return {status:"scored",value:raw.value};
  if (raw.status !== "scored") return {status:raw.status,value:null};
  return null;
}

function confidenceFromGroups(groups) {
  const n = groups.length;
  if (n === 0) return "insufficient";
  if (n === 1) return "limited";
  if (n === 2) return "multiple";
  return "consistent";
}

function describeStatus(score, confidence, hasBehaviorEvidence) {
  if (confidence === "insufficient") return "hold";
  if (confidence === "limited") return "hypothesis";
  if (confidence === "multiple" && hasBehaviorEvidence) return "strong";
  if (confidence === "consistent" && hasBehaviorEvidence) return "strong";
  return "hypothesis";
}

export function analyzeAnswers(answers = {}) {
  const normalized = {};
  for (const q of QUESTIONS) {
    const a = normalizeAnswer(answers[q.id]);
    if (a) normalized[q.id] = a;
  }

  const collected = {};
  for (const [questionId, mapping] of Object.entries(QUESTION_FEATURE_MAP)) {
    const [featureId, evidenceId, groupId] = mapping;
    const answer = normalized[questionId];
    if (!answer) continue;
    if (!collected[featureId]) collected[featureId] = [];
    collected[featureId].push({questionId,evidenceId,groupId,...answer});
  }

  const features = Object.values(FEATURE_DEFINITIONS).map(def => {
    const items = collected[def.id] || [];
    const scored = items.filter(x => x.status === "scored");
    const groups = new Map();
    for (const item of scored) {
      if (!groups.has(item.groupId)) groups.set(item.groupId, []);
      groups.get(item.groupId).push(item.value);
    }
    // 同じ証拠グループ内の複数質問は一つの証拠として扱う。
    const groupValues = [...groups.values()].map(values => values.reduce((a,b)=>a+b,0)/values.length);
    const score = groupValues.length ? Math.round((groupValues.reduce((a,b)=>a+b,0)/groupValues.length)*100)/100 : null;
    const confidence = confidenceFromGroups(groupValues);
    const relatedBehavior = def.domain === "ability" ? scored.some(x => x.questionId.startsWith("X")) : false;
    const hasBehaviorEvidence = false; // 自己回答のみでは実際の行動・能力を外部検証できない
    const status = describeStatus(score, confidence, hasBehaviorEvidence);
    const nonScored = items.filter(x => x.status !== "scored").map(x => x.status);
    let expression = "unverified";
    if (def.domain === "behavior" && scored.length) expression = "self_reported";
    return {
      ...def,
      strength: score,
      confidence,
      evidence: items.map(x => ({question_id:x.questionId,evidence_id:x.evidenceId,group_id:x.groupId,status:x.status,value:x.value})),
      expression,
      conditions: nonScored.includes("context_dependent") ? "conditional" : "unknown",
      contradictions: [],
      status,
      explanation: score === null
        ? "判断できる回答が不足しています。"
        : `自己回答上の傾向値は ${score.toFixed(2)} / 4 です。確信度は ${confidence} として扱います。`,
      application: "具体的な場面や経験を追加で確認してから、活用方法を提案します。"
    };
  });

  const domainSummary = ["ability","traits","motivation","needs","values","behavior","environment"].map(domain => {
    const qs = QUESTIONS.filter(q => q.domain === domain);
    const answered = qs.filter(q => normalized[q.id]);
    const scored = qs.filter(q => normalized[q.id]?.status === "scored");
    return {
      domain,
      total_questions: qs.length,
      answered_questions: answered.length,
      scored_questions: scored.length,
      non_scored_questions: answered.length - scored.length,
      completion: Math.round(answered.length / qs.length * 100)
    };
  });

  const relations = RELATION_DEFINITIONS.map(([from,to,type,explanation]) => {
    const a = features.find(f => f.id === from);
    const b = features.find(f => f.id === to);
    const bothHaveEvidence = a?.strength !== null && b?.strength !== null;
    const evidenceSupported = bothHaveEvidence && a.confidence !== "insufficient" && b.confidence !== "insufficient";
    return {
      from,to,
      status: !evidenceSupported ? "unknown" : type === "supporting" ? "hypothesis" : type,
      line: !evidenceSupported ? "none" : type === "supporting" ? "dotted" : type === "context" ? "branch" : "dotted",
      explanation
    };
  });

  return {
    schema_version:"1.0.0",
    questionnaire_version:"personality-strength-60q-v1",
    answer_count:Object.keys(normalized).length,
    domain_summary:domainSummary,
    features,
    relationships:relations,
    limitations:[
      "これは自己回答に基づく振り返りであり、標準化・妥当性検証済みの心理検査ではありません。",
      "自己評価だけで客観的な能力や実績を確定することはできません。",
      "環境の好みは、その環境での実際の成果を示すものではありません。",
      "欲求の強さは、現在その欲求が満たされていないことを意味しません。",
      "回答が少ない特徴や矛盾がある特徴は、確定せず保留します。"
    ]
  };
}
