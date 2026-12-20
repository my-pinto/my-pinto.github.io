import { buildEmblemDesign } from './emblem-design-engine.js';

// 漢字3文字は正式順位とは分け、回答根拠のある特徴を組み合わせて選ぶ。
const BODY_EMBLEM = {
 brain:['inquiry_structure','探','背景や仕組みを深く理解する'],
 eyes:['information_decision','見','情報の要点や違いを見極める'],
 ears:['interpersonal_understanding','聴','相手の話を受け止め意図を捉える'],
 mouth_throat:['expression_collaboration','伝','考えを相手に伝わる形にする'],
 chest:['security_pace','心','自分の感情や内側の状態に気づく'],
 abdomen:['autonomy_decision','志','自分の原動力や望みを理解する'],
 shoulders:['expression_collaboration','調','異なる意見や事情を調整する'],
 spine:['integrity_consistency','芯','大切な価値観や判断基準を持つ'],
 arms:['achievement_results','進','周囲に働きかけ物事を進める'],
 hands_fingers:['execution_improvement','磨','計画し実行し方法を改善する'],
 skin:['personal_boundaries','境','適切な距離や境界を整える'],
 legs_knees:['growth_learning','転','状況に応じて切り替え再び進む'],
 feet:['execution_improvement','拓','自分で最初の一歩を切り開く']
};
const DOMAIN_EMBLEM = {
 motivation:['achievement_results','志','意欲につながるものを大切にする'],
 needs:['security_pace','安','大切にしたい状態を持つ'],
 values:['integrity_consistency','誠','選択や判断で誠実さを重んじる'],
 behavior:['execution_improvement','行','最近の行動として実際に動く'],
 environment:['planning_outlook','環','力を発揮しやすい環境を意識する']
};
const STATUS_EMBLEM = {
 no_experience:['response_no_experience','未','経験や機会がないことを回答で示す'],
 varies_by_situation:['response_varies','柔','状況によって異なると回答する'],
 cannot_judge:['response_uncertain','慎','現時点では判断が難しいと回答する'],
 prefer_not_to_answer:['response_private','守','回答を控える選択をする']
};
const LAST_RESORT = [
 ['reflection_now','今','今回の回答をもとに自分を振り返る'],
 ['reflection_thought','考','自分の考えを確かめる'],
 ['reflection_choice','選','自分の判断で回答を選ぶ']
];

function buildCandidates(analysis){
 const out=[];
 (analysis?.body||[]).forEach((part,index)=>{
  const def=BODY_EMBLEM[part.id];
  if(!def||part.score==null||!(part.valid_count>0))return;
  out.push({cluster_id:def[0],kanji:def[1],meaning:def[2],cluster_name:part.name,score:part.score*20,evidence_count:part.valid_count,confidence:part.eligible_for_rank?'three_answer_basis':'partial_answer_basis',source_question_ids:[],source_order:index});
 });
 (analysis?.supplemental||[]).forEach((domain,index)=>{
  const def=DOMAIN_EMBLEM[domain.id];
  if(!def||domain.score==null||!(domain.valid_count>0))return;
  out.push({cluster_id:def[0],kanji:def[1],meaning:def[2],cluster_name:domain.name,score:domain.score*20,evidence_count:domain.valid_count,confidence:'supplemental_answer_basis',source_question_ids:[],source_order:20+index});
 });
 out.sort((a,b)=>b.score-a.score||b.evidence_count-a.evidence_count||a.source_order-b.source_order);
 return out;
}
function selectThree(analysis,candidates){
 const selected=[];
 const add=item=>{if(item&&!selected.some(x=>x.kanji===item.kanji||x.cluster_id===item.cluster_id))selected.push(item)};
 candidates.forEach(add);
 // 採点対象外の回答状態も、性格を断定せず「回答の仕方」として反映する。
 if(selected.length<3){
  const counts={};
  Object.values(analysis?.answers||{}).forEach(a=>{if(a?.status&&a.status!=='scored')counts[a.status]=(counts[a.status]||0)+1});
  Object.entries(STATUS_EMBLEM).sort((a,b)=>(counts[b[0]]||0)-(counts[a[0]]||0)).forEach(([status,def])=>{
   if((counts[status]||0)>0)add({cluster_id:def[0],kanji:def[1],meaning:def[2],cluster_name:'回答状態',score:50,evidence_count:counts[status],confidence:'response_status_basis',source_question_ids:[]});
  });
 }
 // すべての回答が採点対象外でも、診断への回答行動を表す中立的な3文字を確定する。
 LAST_RESORT.forEach(([cluster_id,kanji,meaning])=>{if(selected.length<3)add({cluster_id,kanji,meaning,cluster_name:'回答の振り返り',score:50,evidence_count:1,confidence:'answer_reflection_basis',source_question_ids:[]})});
 return selected.slice(0,3);
}

export function buildPersonalEmblem(analysis){
 const candidates=buildCandidates(analysis);
 const selected=selectThree(analysis,candidates);
 const designClusters=selected.map((x,index)=>({id:x.cluster_id,name:x.cluster_name,score:x.score,core_feature_count:1,evidence_count:x.evidence_count,confidence:x.confidence,lead_domain:x.cluster_id,position:index+1}));
 const design=buildEmblemDesign(designClusters,'provisional',analysis);
 const kanji=selected.map((x,index)=>({...x,position:index+1}));
 const title=kanji.map(x=>x.kanji).join('');
 const narrative=`「${title}」は、${kanji.map(x=>`${x.kanji}（${x.meaning}）`).join('、')}という、今回の回答に表れた特徴や回答傾向を組み合わせた個性の象徴です。漢字の並びは順位を示すものではありません。`;
 return {schema_version:'mypinto-emblem-13-v2',status:'provisional',title,kanji,palette:{name:'個性の光彩',colors:design.colors||['#8CBFE0','#B9B0DD','#E5D8EA']},narrative,design,selection_method:'有効な部位・補助領域の回答傾向を基に3文字を選びます。十分な採点根拠がない場合は、回答状態または回答行動を表す中立的な文字で補います。漢字は順位ではありません。',limitations:['漢字と造形はMyPinto独自の象徴表現であり、標準化された心理尺度ではありません。','採点対象外の回答しかない場合は、性格を推定せず回答の仕方・振り返りを表す文字を表示します。','自己回答に基づく振り返りであり、客観的な能力や実績を確定するものではありません。']};
}
