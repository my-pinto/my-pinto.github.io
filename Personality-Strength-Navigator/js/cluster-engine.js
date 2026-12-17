import { FEATURE_DEFINITIONS } from './analysis-engine.js';

// 異なる心理的側面（能力・動機・価値観・行動など）を一つの平均値に混ぜない。
export const CLUSTER_DEFINITIONS = [
 {id:'inquiry_structure',name:'探究・構造理解',core:['information_finding','deep_understanding','analysis','holistic_view'],support:['inquiry_motivation','depth_interest'],context:[]},
 {id:'creation_change',name:'発想・変化創出',core:['ideation','openness_to_change'],support:['creative_motivation'],context:['challenge_environment']},
 {id:'planning_outlook',name:'計画・見通し',core:['planning','foresight','planning_behavior'],support:[],context:['security_need','stability_value','role_clarity_environment']},
 {id:'execution_improvement',name:'実行・継続・改善',core:['execution','initiative_behavior','action_behavior','resumption_behavior','improvement_behavior'],support:[],context:[]},
 {id:'autonomy_decision',name:'自律・自己決定',core:['judgment','self_decision_behavior'],support:['autonomy_motivation','autonomy_need','authenticity_value','freedom_value'],context:['autonomy_environment']},
 {id:'interpersonal_understanding',name:'対人理解・関係調整',core:['listening','emotion_awareness','emotion_regulation','interpersonal_distance','adaptability'],support:['contribution_motivation','connection_motivation','connection_need'],context:['collaboration_environment','distance_environment']},
 {id:'expression_collaboration',name:'表現・協働調整',core:['expression','coordination'],support:['fairness_value','social_meaning_value','connection_motivation'],context:['collaboration_environment']},
 {id:'achievement_results',name:'成果・達成志向',core:['achievement_motivation','results_value'],support:['utilization_need'],context:[]},
 {id:'growth_learning',name:'成長・学習志向',core:['application','growth_motivation'],support:['growth_need','growth_value'],context:['challenge_environment']},
 {id:'integrity_consistency',name:'誠実・一貫した判断',core:['principle_consistency','integrity_value'],support:['fairness_value','authenticity_value'],context:[]},
 {id:'recognition_orientation',name:'承認・評価への志向',core:['recognition_motivation','recognition_need'],support:[],context:[]},
 {id:'security_pace',name:'安心・自分のペース',core:['security_need','stability_value'],support:[],context:['focus_environment','pace_environment','support_environment']},
 {id:'information_decision',name:'情報収集・判断準備',core:['information_finding','information_seeking_behavior','judgment','deep_understanding'],support:[],context:[]},
 {id:'personal_boundaries',name:'関係の境界・自分の領域',core:['interpersonal_distance','boundary_need'],support:[],context:['distance_environment']}
];
const DOMAIN_BY_FEATURE = Object.fromEntries(Object.values(FEATURE_DEFINITIONS).map(f=>[f.id,f.domain]));
const to100 = value => value == null ? null : Math.max(0,Math.min(100,Number(value)*25));
const mean = values => values.length ? values.reduce((a,b)=>a+b,0)/values.length : null;
const featureMap = analysis => new Map((analysis?.features||[]).map(f=>[f.id,f]));

export function buildClusters(analysis){
 const byId=featureMap(analysis);
 const rows=CLUSTER_DEFINITIONS.map((def,index)=>{
  const collect=ids=>ids.map(id=>({id,feature:byId.get(id)})).filter(x=>x.feature && Number.isFinite(x.feature.strength) && x.feature.confidence!=='insufficient');
  const core=collect(def.core),support=collect(def.support),context=collect(def.context);
  const facets=new Map();
  for(const item of core){const domain=DOMAIN_BY_FEATURE[item.id]||'other';if(!facets.has(domain))facets.set(domain,[]);facets.get(domain).push(item);}
  const facetScores=[...facets.entries()].map(([domain,items])=>({domain,score:mean(items.map(x=>to100(x.feature.strength))),feature_ids:items.map(x=>x.id),evidence_count:new Set(items.flatMap(x=>(x.feature.evidence||[]).filter(e=>e.status==='scored').map(e=>e.question_id))).size}));
  // 最大facetを代表値にするが、別ドメインを平均しない。どの側面が代表かを必ず併記。
  facetScores.sort((a,b)=>b.score-a.score || b.evidence_count-a.evidence_count || a.domain.localeCompare(b.domain));
  const lead=facetScores[0]||null;
  const supportScore=mean(support.map(x=>to100(x.feature.strength)));
  const contextScore=mean(context.map(x=>to100(x.feature.strength)));
  const evidenceIds=[...new Set([...core,...support,...context].flatMap(x=>(x.feature.evidence||[]).filter(e=>e.status==='scored').map(e=>e.question_id)))];
  const distinctDomains=facetScores.length;
  const spread=facetScores.length>1?facetScores[0].score-facetScores[facetScores.length-1].score:null;
  return {id:def.id,name:def.name,score:lead?.score??null,lead_domain:lead?.domain??null,facet_scores:facetScores,
   support_score:supportScore,context_score:contextScore,core_feature_ids:core.map(x=>x.id),support_feature_ids:support.map(x=>x.id),context_feature_ids:context.map(x=>x.id),
   observed_domains:distinctDomains?facetScores.map(x=>x.domain):[],evidence_question_ids:evidenceIds,evidence_count:evidenceIds.length,core_feature_count:core.length,
   coverage:def.core.length?core.length/def.core.length:0,confidence:!lead?'insufficient':evidenceIds.length>=4?'broader_self_report':evidenceIds.length>=2?'multiple_answers':'limited_self_report',
   contrasts:spread!==null&&spread>=25?[{type:'facet_spread',difference:Math.round(spread*10)/10,description:'異なる側面の得点差。単一の総合特性として統合していません。'}]:[],_index:index};
 });
 const valid=rows.filter(x=>x.score!==null),values=valid.map(x=>x.score),min=values.length?Math.min(...values):null,max=values.length?Math.max(...values):null;
 rows.forEach(x=>x.distinctiveness=x.score===null?null:(max===min?0:Math.round((x.score-min)/(max-min)*1000)/10));
 return rows.sort((a,b)=>(b.score??-1)-(a.score??-1)||b.evidence_count-a.evidence_count||a._index-b._index).map(({_index,...x},i)=>({...x,rank:x.score===null?null:i+1}));
}
