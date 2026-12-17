// 比較値を関係性の断定に使わず、会話のきっかけとして整理する。
export function buildCompatibilityNarrative(comparison){
 if(!comparison||comparison.similarity_score===null||!Number.isFinite(comparison.similarity_score))
  return {status:'insufficient',title:'相性紋章は保留',subtitle:'比較できる回答根拠が不足しています。',highlights:[],differences:[],prompts:[]};
 const score=comparison.similarity_score;
 const title=score>=80?'共鳴のきらめき':score>=65?'重なり合う光':score>=50?'それぞれの彩り': '異なる個性の響き';
 const subtitle=score>=80?'回答傾向に共通する部分が多く見られます。':score>=65?'共通する傾向がいくつか見られます。':score>=50?'共通点と違いの両方が見られます。':'回答傾向には違いが見られます。';
 const usable=(comparison.axes||[]).filter(a=>Number.isFinite(a.score));
 const high=usable.filter(a=>a.score>=75).sort((a,b)=>b.score-a.score).slice(0,2).map(a=>a.name);
 const low=usable.filter(a=>a.score<60).sort((a,b)=>a.score-b.score).slice(0,2).map(a=>a.name);
 const prompts=low.map(name=>`${name}について、心地よい関わり方や希望をお互いに聞いてみましょう。`);
 if(!prompts.length)prompts.push('共通している点が、実際の場面でどのように表れるか話してみましょう。');
 return {status:'estimated',title,subtitle,highlights:high,differences:low,prompts};
}
