const WORDING = {
  insufficient: "現時点では判断材料が不足しています。",
  limited: "回答から可能性がうかがえますが、追加の経験確認が必要です。",
  multiple: "複数の異なる視点から同じ傾向が示されています。",
  consistent: "複数の独立した視点で一貫した傾向が見られます。"
};

export function createCautiousNarrative(analysis) {
  const supported = analysis.features
    .filter(f => f.strength !== null && f.status !== "hold")
    .sort((a,b) => (b.strength ?? -1) - (a.strength ?? -1));
  const candidates = supported.slice(0, 5).map(f => ({
    title: f.name,
    description: f.description,
    confidence: f.confidence,
    wording: WORDING[f.confidence],
    caution: f.domain === "environment"
      ? "これは環境の好みを示すもので、実際の成果や適職を確定するものではありません。"
      : f.domain === "needs"
      ? "大切にしたい状態を示すもので、現在満たされていないことを意味しません。"
      : f.domain === "behavior"
      ? "直近3か月の自己申告であり、すべての場面で同じ行動をするとは限りません。"
      : "自己回答に基づく傾向であり、客観的な能力の証明ではありません。"
  }));
  return {
    heading: "回答から見えてきた特徴の候補",
    note: "この一覧は特徴候補です。根拠が限定的なものを確定的な性格タイプとして扱いません。",
    candidates,
    limitations: analysis.limitations
  };
}
