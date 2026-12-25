export { comparePersonalityProfiles } from './compatibility-engine.js';
import { analyzeAnswers } from './analysis-engine.js';
import { buildHumanMap } from './visualizations/human-map.js';
import { buildDomainProfile } from './visualizations/domain-profile.js';
import { buildPersonalEmblem } from './emblem-engine.js';

const PROFILE = {
 brain:{focus:'思考・分析・理解',action:'情報をそのまま受け取るだけでなく、背景や要素を分け、全体のつながりを考えてから判断する'},
 eyes:{focus:'観察・気づき',action:'情報や状況の中から重要な点を見つけ、小さな変化や違いを捉える'},
 ears:{focus:'傾聴・意図理解',action:'相手の話を最後まで聞き、言葉の前後関係を踏まえて意図を確かめる'},
 mouth_throat:{focus:'言語化・説明',action:'考えや情報を整理し、相手に伝わる言葉や説明に置き換える'},
 chest:{focus:'感情の把握・調整',action:'自分の感情の変化や理由に気づき、状態に応じて落ち着く方法を取る'},
 abdomen:{focus:'動機・意欲の理解',action:'自分が何に意欲を感じ、どのような条件で意欲を保ちやすいかを捉える'},
 shoulders:{focus:'調整・合意形成',action:'異なる意見や事情を整理し、互いが協力できる進め方を考える'},
 spine:{focus:'信念・価値観',action:'自分が大切にする判断基準を意識し、新しい情報を踏まえて判断を見直す'},
 arms:{focus:'働きかけ・推進',action:'必要な相手に自分から声をかけ、協力を求めたり次の行動を提案したりする'},
 hands_fingers:{focus:'計画・実行・改善',action:'必要な手順を組み立て、作業に落とし込み、結果を振り返って方法を改善する'},
 skin:{focus:'距離感・境界の調整',action:'相手との関係を保ちながら、自分の負担や引き受ける範囲を見極めて関わり方を調整する'},
 legs_knees:{focus:'切替・回復・再開',action:'条件や状況の変化に合わせて方法を切り替え、中断したことにも再び取り組む'},
 feet:{focus:'主体性・最初の一歩',action:'始める必要がある場面で最初の行動を自分で決め、できる範囲から取りかかる'}
};
const STRONG = new Set(['brain','eyes','ears','mouth_throat','chest','abdomen','shoulders','spine','arms','hands_fingers','skin','legs_knees','feet']);

const CHARACTER_METRIC_SOURCES = [
 {id:'motivation',name:'動機',kind:'supplemental',source:'motivation'},
 {id:'needs',name:'欲求',kind:'supplemental',source:'needs'},
 {id:'values',name:'価値観',kind:'supplemental',source:'values'},
 {id:'thinking',name:'思考',kind:'body',source:['brain','eyes']},
 {id:'emotion',name:'感情',kind:'body',source:['chest']},
 {id:'action',name:'行動',kind:'supplemental',source:'behavior'},
 {id:'interpersonal',name:'対人',kind:'body',source:['ears','mouth_throat','shoulders','arms','skin']},
 {id:'strength',name:'強み',kind:'body',source: 'all'},
 {id:'adaptation',name:'適応',kind:'body',source:['skin','legs_knees']},
 {id:'environment',name:'環境',kind:'supplemental',source:'environment'}
];
function toHundred(score){return score==null?null:Math.max(0,Math.min(100,Math.round((score-1)*25)));}
function buildCharacterDomains(analysis){
 const supplemental=new Map((analysis.supplemental||[]).map(x=>[x.id,x]));
 const body=new Map((analysis.body||[]).map(x=>[x.id,x]));
 return CHARACTER_METRIC_SOURCES.map(metric=>{
  let score=null,complete=false;
  if(metric.kind==='supplemental'){
   const source=supplemental.get(metric.source);
   if(source?.complete&&source.valid_count===source.question_count&&source.score!=null){score=toHundred(source.score);complete=true;}
  }else{
   const parts=metric.source==='all'?[...body.values()]:metric.source.map(id=>body.get(id)).filter(Boolean);
   if(parts.length&&(metric.source==='all'?parts.length===13:parts.length===metric.source.length)&&parts.every(x=>x.complete&&x.valid_count===x.question_count&&x.score!=null)){
    score=toHundred(parts.reduce((sum,x)=>sum+x.score,0)/parts.length);complete=true;
   }
  }
  return {id:metric.id,name:metric.name,score,complete};
 });
}

function strengthWording(score){
 if(score>=4.5) return '回答には、比較的はっきりとした傾向が表れています。';
 if(score>=3.75) return '回答には、その傾向が見られます。';
 if(score>=3) return '回答からは、そのような場面があることがうかがえます。';
 return 'この部位については、今回の回答だけで強みと断定することはできません。';
}
function buildIntegratedNarrative(parts){
 if(!parts.length) return {title:'特徴部位',text:'各部位の有効回答がそろっていないため、統合した説明を表示できません。',evidence:''};
 const ids=new Set(parts.map(p=>p.id));
 const cognitive=['brain','eyes','ears','mouth_throat'].some(id=>ids.has(id));
 const inner=['chest','abdomen','spine'].some(id=>ids.has(id));
 const interpersonal=['shoulders','arms','skin'].some(id=>ids.has(id));
 const action=['hands_fingers','legs_knees','feet'].some(id=>ids.has(id));
 let text='';
 if(cognitive && inner && interpersonal && action){
  text='情報や相手の意図を丁寧に捉え、自分が大切にする判断基準を踏まえて考えを整理しながら、周囲との関わり方を調整し、必要な手順を組み立てて行動へ移していく傾向が見られます。';
 }else if(cognitive && inner && interpersonal){
  text='情報や相手の意図を丁寧に捉え、自分の感情や大切にする判断基準も踏まえて考えを整理し、周囲の事情に合わせて関わり方を調整する傾向が見られます。';
 }else if(cognitive && inner && action){
  text='情報や状況の要点を捉え、自分の動機や判断基準を踏まえて考えを整理し、納得できる方法を組み立てて行動へ移す傾向が見られます。';
 }else if(cognitive && interpersonal && action){
  text='情報や相手の意図を捉えて状況を整理し、周囲と協力できる進め方を考えながら、必要な手順を組み立てて行動へ移す傾向が見られます。';
 }else if(inner && interpersonal && action){
  text='自分の感情や判断基準を大切にしながら、周囲との関わり方を調整し、状況に応じて方法を切り替えながら具体的な行動へつなげる傾向が見られます。';
 }else if(cognitive && inner){
  text='情報や状況の要点を捉え、自分の感情や原動力、大切にする判断基準を踏まえて考えを整理し、納得できる選択につなげる傾向が見られます。';
 }else if(cognitive && interpersonal){
  text='情報や相手の意図を丁寧に捉え、異なる事情を整理しながら、相手に伝わる形で考えをまとめ、協力しやすい関わり方を探る傾向が見られます。';
 }else if(cognitive && action){
  text='情報の重要な点や変化を捉えて全体像を整理し、必要な手順を組み立て、状況に合わせて改善しながら行動へ移す傾向が見られます。';
 }else if(inner && interpersonal){
  text='自分の感情や大切にする判断基準を把握しながら、相手や周囲の事情にも目を向け、互いに無理のない関わり方を調整する傾向が見られます。';
 }else if(inner && action){
  text='自分の原動力や判断基準を確かめ、納得できる目標や手順を組み立てながら、状況に応じて方法を調整して行動する傾向が見られます。';
 }else if(interpersonal && action){
  text='周囲の状況や相手の事情を踏まえて協力の進め方を考え、必要な相手に働きかけながら、具体的な行動へつなげる傾向が見られます。';
 }else if(cognitive){
  text='情報や状況の中から重要な点や変化を捉え、背景や相手の意図を整理して、全体像を理解しようとする傾向が見られます。';
 }else if(inner){
  text='自分の感情や原動力、大切にしたい判断基準を把握し、納得できる選択をしようとする傾向が見られます。';
 }else if(interpersonal){
  text='相手や周囲の事情を踏まえ、協力の進め方や自分が関わる範囲を調整しようとする傾向が見られます。';
 }else{
  text='必要な手順を組み立てて行動に移し、状況が変われば方法を切り替えながら進めようとする傾向が見られます。';
 }
 return {title:'特徴部位',text,evidence:''};
}

export function buildPersonalityProfile(answerMap={}){
 const analysis=analyzeAnswers(answerMap);
 const human_map=buildHumanMap(analysis);
 const domains=buildDomainProfile(analysis);
 const emblem=buildPersonalEmblem(analysis);
 const selected=analysis.ranked_body.map(part=>({...part,focus:PROFILE[part.id]?.focus||part.purpose}));
 const character_domains=buildCharacterDomains(analysis);
 const narrative=buildIntegratedNarrative(selected);
 return {
  version:'mypinto-profile-13body-60q-v2', analysis, body:selected, human_map, domains, emblem, character_domains,
  answer_count:analysis.answer_count,
  integrated_profile:narrative,
  interpretation:{is_self_report:true,is_medical_assessment:false,is_objective_ability_test:false,body_map_is_metaphor:true,note:'本人の自己回答から傾向を整理したもので、身体機能・医学的状態・客観的能力を測定するものではありません。'},
 };
}
