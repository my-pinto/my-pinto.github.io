import assert from 'node:assert/strict';
import { buildEmblemDesign } from './emblem-design-engine.js';
const make=(id,score=85)=>({id,score,core_feature_count:2,evidence_count:3,confidence:'multiple_answers'});
const analytical=buildEmblemDesign([make('inquiry_structure'),make('planning_outlook',72)],'provisional');
assert.equal(buildEmblemDesign([], 'insufficient_evidence').status,'held','根拠不足時は造形を保留');
assert.ok(analytical.glow_intensity>=0.3&&analytical.glow_intensity<=0.82,'発光強度を範囲内に制限');
assert.ok(Number.isInteger(analytical.design_index)&&analytical.design_index>=0&&analytical.design_index<1024,'1024デザイン番号');
assert.ok(analytical.frame_style&&analytical.background_style&&analytical.shape_family,'枠・背景・外形を必ず持つ');
assert.ok(analytical.background_stops?.length===3,'背景色を3段階で保持');
assert.deepEqual(analytical,buildEmblemDesign([make('inquiry_structure'),make('planning_outlook',72)],'provisional'),'同じ回答傾向は同じデザインを再現');
const ids=['inquiry_structure','planning_outlook','creation_change','growth_learning','interpersonal_understanding','execution_improvement','autonomy_decision','achievement_results','security_pace','integrity_consistency'];
const samples=[];
for(let j=0;j<120;j++){
 const clusters=ids.map((id,i)=>make(id,((j*17+i*23)%97)+1)).sort((a,b)=>b.score-a.score);
 const features=ids.map((id,i)=>({id,strength:((j*3+i*7)%5),confidence:'multiple_answers'}));
 samples.push(buildEmblemDesign(clusters,'provisional',{features}));
}
for(const key of ['shape_family','frame_style']){
 assert.equal(new Set(samples.map(x=>x[key])).size,8,`${key}は8系統すべてを使用`);
}
assert.deepEqual(new Set(samples.map(x=>x.shape_family)),new Set(['orbital','octagonal','diamond','crest','starburst','hexagonal','quatrefoil','architectural']),'外形は整った8種類に限定し、意図しない非対称形を使わない');
for(const key of ['background_style','pattern']){
 assert.equal(new Set(samples.map(x=>x[key])).size,4,`${key}は4系統すべてを使用`);
}
assert.equal(new Set(samples.map(x=>x.material)).size,4,'光学ガラス・エナメル・鏡面金属・ホログラムの4素材を使う');
assert.ok(new Set(samples.map(x=>x.design_index)).size>100,'プロフィール変化でデザインコードが十分に分散');
console.log('PASS 1024 signature range and deterministic regeneration');
console.log('PASS silhouette, frame, background, inner geometry and material silhouette and frame each have 8 families; background and inner geometry each have 4 families');
console.log('PASS insufficient evidence holds personalized design');
