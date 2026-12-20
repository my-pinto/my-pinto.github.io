import { buildEmblemDesign } from './emblem-design-engine.js';
const EMBLEM_MAP={
 brain:['inquiry_structure','探','物事を深く探り、背景や構造を理解する'],
 eyes:['information_decision','見','情報の要点や違いを見極める'],
 ears:['interpersonal_understanding','聴','相手の話を受け止め、意図を読み取る'],
 mouth_throat:['expression_collaboration','伝','考えを相手に伝わる形にする'],
 chest:['security_pace','心','自分の感情や内側の状態に気づく'],
 abdomen:['autonomy_decision','志','自分の原動力や望む状態を理解する'],
 shoulders:['expression_collaboration','調','異なる意見や事情を調整する'],
 spine:['integrity_consistency','芯','大切な価値観や判断基準を持つ'],
 arms:['achievement_results','進','周囲に働きかけて物事を進める'],
 hands_fingers:['execution_improvement','磨','計画し、実行し、方法を改善する'],
 skin:['personal_boundaries','境','適切な距離や境界を整える'],
 legs_knees:['growth_learning','転','状況に応じて切り替え、再び進む'],
 feet:['execution_improvement','拓','自分で最初の一歩を切り開く']
};
export function buildPersonalEmblem(analysis){
 const selected=(analysis.ranked_body||[]).filter(x=>x.rank<=3);
 const clusters=selected.map((p,i)=>{const [id]=EMBLEM_MAP[p.id]||['inquiry_structure'];return {id,name:p.name,score:p.score*20,core_feature_count:1,evidence_count:p.valid_count||3,confidence:'self_reported',lead_domain:p.id};});
 const uniqueRanks=new Set(selected.map(x=>x.rank));
 const exactThree=selected.length===3&&uniqueRanks.size===3;
 const design=buildEmblemDesign(clusters,exactThree?'provisional':'held',analysis);
 const kanji=exactThree?selected.map(p=>{const [cluster_id,character,meaning]=EMBLEM_MAP[p.id];return {kanji:character,meaning,cluster_id,cluster_name:p.name,score:p.score*20,evidence_count:3,confidence:'self_reported',source_question_ids:[]};}):[];
 const status=exactThree?'provisional':selected.length>=3?'insufficient_distinction':'insufficient_evidence';
 const narrative=exactThree?`今回の回答で特徴が表れた${selected.map(x=>x.name).join('・')}を、${kanji.map(x=>`${x.kanji}（${x.meaning}）`).join('、')}という三つの象徴にまとめた個性紋章です。`:'回答の同点や有効回答数を尊重し、特徴を無理に3つへ絞らず、紋章の文字表現は保留しています。';
 return {schema_version:'mypinto-emblem-13-v1',status,title:kanji.map(x=>x.kanji).join(''),kanji,palette:{name:'個性の光彩',colors:design.colors||['#8CBFE0','#B9B0DD','#E5D8EA']},narrative,design,clusters,limitations:['漢字と造形は回答傾向を表すMyPinto独自の象徴表現です。','同点の特徴を恣意的に選びません。','心理学的な標準尺度や客観的能力の測定ではありません。']};
}
