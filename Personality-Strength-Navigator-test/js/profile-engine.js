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
const GROUPS = [
 {ids:['brain','eyes'],text:'情報の中から重要な点や変化を拾い、背景や要素を整理して全体像をつかむ方向に力が表れています。'},
 {ids:['ears','mouth_throat'],text:'相手の話を受け止めて意図を確かめ、その内容を相手に伝わる言葉へ組み立てる流れが見られます。'},
 {ids:['ears','shoulders'],text:'相手の話の意図を確かめたうえで、異なる立場の事情を整理し、折り合える進め方を考える傾向がうかがえます。'},
 {ids:['brain','hands_fingers'],text:'考えを分析して終わらせず、手順や作業に落とし込み、結果を見ながら改善するところまでつなげやすい組み合わせです。'},
 {ids:['spine','arms'],text:'自分の判断基準を持ちながら、必要な場面では周囲に働きかけ、考えを具体的な行動へ移そうとする傾向が見られます。'},
 {ids:['shoulders','arms'],text:'人や意見の違いを整理するだけでなく、関係者に働きかけて協力を得ながら物事を進める方向に特徴が表れています。'},
 {ids:['chest','skin'],text:'自分の感情や負担に気づき、相手との関係を保ちながら関わる範囲や距離を調整することを重視する傾向があります。'},
 {ids:['legs_knees','feet'],text:'状況が変わったときに方法を切り替える柔軟さと、自分で最初の一歩を決めて動き出す姿勢が組み合わさっています。'},
 {ids:['abdomen','spine'],text:'自分の原動力を理解し、大切にしたい価値観を判断のよりどころにして、納得できる選択をしようとする傾向がうかがえます。'},
 {ids:['mouth_throat','arms'],text:'考えを言葉にして伝えることと、周囲に働きかけることが結びつき、提案や説明を通じて物事を前に進めようとします。'}
];
function strengthWording(score){
 if(score>=4.5) return '回答には、比較的はっきりとした傾向が表れています。';
 if(score>=3.75) return '回答には、その傾向が見られます。';
 if(score>=3) return '回答からは、そのような場面があることがうかがえます。';
 return 'この部位については、今回の回答だけで強みと断定することはできません。';
}
function buildIntegratedNarrative(parts){
 if(!parts.length) return {title:'特徴を確定できませんでした',text:'人体性格マップの正式順位を出すには、各部位に対応する3問すべての有効回答が必要です。今回は順位を確定できる部位がないため、特徴を推測して補うことはしていません。',evidence:'有効回答がそろった部位がありません。'};
 const ids=parts.map(p=>p.id), names=parts.map(p=>p.name);
 const distinctRanks=[...new Set(parts.map(p=>p.rank))];
 const title=parts.length>3?(distinctRanks.length===1?'複数の領域に同じ順位で特徴が表れています':'複数の特徴が組み合わさっています'):
  parts.length===1?`${names[0]}に特徴が表れています`:parts.length===2?`${names[0]}と${names[1]}の特徴が表れています`:`${names.slice(0,2).join('・')}などの特徴が組み合わさっています`;
 const lead=`今回の回答では、${names.join('・')}に関する傾向が正式順位の対象として表れています。同点は同じ順位として扱い、該当する部位をすべて反映しています。`;
 const themes=[];
 const cognitive=['brain','eyes','ears','mouth_throat'].filter(id=>ids.includes(id));
 const inner=['chest','abdomen','spine'].filter(id=>ids.includes(id));
 const interpersonal=['shoulders','arms','skin'].filter(id=>ids.includes(id));
 const action=['hands_fingers','legs_knees','feet'].filter(id=>ids.includes(id));
 if(cognitive.length) themes.push('情報の重要な点や変化を捉え、背景や相手の意図を整理し、必要に応じて言葉にして伝える');
 if(inner.length) themes.push('自分の感情や原動力、大切にしたい判断基準を把握し、納得できる選択につなげる');
 if(interpersonal.length) themes.push('相手や周囲の事情を踏まえ、協力の進め方や自分が関わる範囲を調整する');
 if(action.length) themes.push('手順を組み立てて行動に移し、状況が変われば方法を切り替えながら進める');
 let middle=themes.length>1?`${themes.slice(0,-1).map(x=>'「'+x+'こと」').join('、')}と、「${themes.at(-1)}こと」が組み合わさっています。`:themes.length===1?`「${themes[0]}こと」が表れています。`:'複数の行動傾向が重なっています。';
 const caution=parts.some(p=>p.score<3.75)?'ただし、今回の結果は自己回答に基づく傾向の整理であり、実際の能力やあらゆる状況での行動を断定するものではありません。':'これらの傾向は、いつでも同じように表れるという意味ではなく、経験や環境によって発揮のされ方が変わります。';
 return {title,text:[lead,middle,caution].join(' '),evidence:`統合対象：${names.join('・')}。各部位3問の基本回答に、意味的に関連する補助回答を加味して算出。`};
}

export function buildPersonalityProfile(answerMap={}){
 const analysis=analyzeAnswers(answerMap);
 const human_map=buildHumanMap(analysis);
 const domains=buildDomainProfile(analysis);
 const emblem=buildPersonalEmblem(analysis);
 const selected=analysis.ranked_body.map(part=>({...part,focus:PROFILE[part.id]?.focus||part.purpose}));
 const narrative=buildIntegratedNarrative(selected);
 return {
  version:'mypinto-profile-13body-60q-v2', analysis, body:selected, human_map, domains, emblem,
  answer_count:analysis.answer_count,
  integrated_profile:narrative,
  interpretation:{is_self_report:true,is_medical_assessment:false,is_objective_ability_test:false,body_map_is_metaphor:true,note:'本人の自己回答から傾向を整理したもので、身体機能・医学的状態・客観的能力を測定するものではありません。'},
 };
}
