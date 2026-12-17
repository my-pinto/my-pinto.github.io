// 2人分の本人回答がそろった場合だけ比較する。類似度は関係の良し悪しを示さない。
const AXES = [
 {id:'values',name:'価値観',features:['authenticity_value','integrity_value','fairness_value','freedom_value','stability_value','growth_value','results_value','social_meaning_value'],weight:.25},
 {id:'motivation',name:'動機・ニーズ',features:['achievement_motivation','growth_motivation','inquiry_motivation','creative_motivation','autonomy_motivation','contribution_motivation','connection_motivation','recognition_motivation','security_need','autonomy_need','recognition_need','connection_need','growth_need','utilization_need','enjoyment_need','boundary_need'],weight:.25},
 {id:'communication',name:'対人・コミュニケーション',features:['listening','expression','coordination','emotion_awareness','emotion_regulation','interpersonal_distance','adaptability'],weight:.20},
 {id:'pace',name:'行動・ペース',features:['initiative_behavior','self_decision_behavior','planning_behavior','information_seeking_behavior','action_behavior','switching_behavior','resumption_behavior','improvement_behavior'],weight:.10},
 {id:'environment',name:'環境の好み',features:['focus_environment','collaboration_environment','autonomy_environment','role_clarity_environment','support_environment','challenge_environment','pace_environment','distance_environment'],weight:.20}
];
const featureMap = profile => new Map((profile?.analysis?.features||[]).map(f=>[f.id,f]));
export function comparePersonalityProfiles(profileA,profileB){
 if(!profileA?.analysis||!profileB?.analysis)return {status:'insufficient_profiles',similarity_score:null,reason:'2人分の診断結果が必要です。'};
 const a=featureMap(profileA),b=featureMap(profileB);
 const axes=AXES.map(axis=>{
  const pairs=axis.features.map(id=>[a.get(id),b.get(id)]).filter(([x,y])=>x&&y&&Number.isFinite(x.strength)&&Number.isFinite(y.strength));
  if(pairs.length<2)return {...axis,score:null,coverage:pairs.length/axis.features.length,compared_features:pairs.length};
  const score=pairs.reduce((sum,[x,y])=>sum+(1-Math.abs(x.strength-y.strength)/4),0)/pairs.length*100;
  return {...axis,score:Math.round(score*10)/10,coverage:pairs.length/axis.features.length,compared_features:pairs.length};
 });
 const usable=axes.filter(x=>x.score!==null);
 if(usable.length<2)return {status:'insufficient_evidence',similarity_score:null,axes,reason:'比較できる共通回答が少ないため、類似度は表示しません。'};
 const weight=usable.reduce((s,x)=>s+x.weight,0);
 const similarity_score=Math.round(usable.reduce((s,x)=>s+x.score*x.weight,0)/weight*10)/10;
 // Differences are surfaced as conversation prompts only; they are never treated as positive complementarity.
 const differences=axes.filter(x=>x.score!==null&&x.score<60).map(x=>({axis:x.name,score:x.score,prompt:`${x.name}の好みや傾向に違いがある可能性があります。互いの希望を確認してみましょう。`}));
 return {status:'estimated_similarity',similarity_score,axes,coverage:usable.length/AXES.length,differences,reason:'回答上の近さを示す参考値です。関係の良し悪し、補完関係、将来の相性を判定するものではありません。違いは優劣ではなく、話し合いのきっかけとして扱います。'};
}
