import { buildEmblemDesign } from './emblem-design-engine.js';
import { buildClusters } from './cluster-engine.js';

export const KANJI_DICTIONARY = {
 inquiry_structure:[['探','探究する'],['究','深く掘り下げる'],['理','構造や道理を捉える'],['察','細かな兆しを読み取る'],['識','知識を結び付ける']],
 creation_change:[['創','新しいものを生み出す'],['想','自由に発想する'],['拓','可能性や道を切り開く'],['新','変化を受け入れる']],
 planning_outlook:[['計','順序立てて考える'],['策','方法を組み立てる'],['先','先を見通す'],['整','物事を整理する']],
 execution_improvement:[['行','考えを行動に移す'],['進','前へ進める'],['遂','最後までやり遂げる'],['磨','工夫して改善する'],['貫','継続して取り組む']],
 autonomy_decision:[['自','自分の意思を持つ'],['律','自分を整える'],['志','意志を持って選ぶ'],['選','自ら選択する']],
 interpersonal_understanding:[['聴','相手の声を受け止める'],['心','感情や気持ちを理解する'],['察','相手の意図を汲み取る'],['和','関係の調和を図る'],['調','関係を調整する']],
 expression_collaboration:[['伝','考えを伝える'],['結','人や意見を結び付ける'],['響','思いを届ける'],['協','力を合わせる']],
 achievement_results:[['成','成果へつなげる'],['達','目標に到達する'],['実','形にして実現する'],['標','目標を定める']],
 growth_learning:[['学','学び続ける'],['伸','能力を伸ばす'],['育','可能性を育てる'],['開','新しい可能性を開く']],
 integrity_consistency:[['誠','誠実さを大切にする'],['真','真実や本質を重んじる'],['信','信念を持つ'],['芯','自分の軸を保つ'],['義','筋を通す']],
 recognition_orientation:[['認','認め合うことを大切にする'],['輝','努力や個性を輝かせる'],['証','努力の証を大切にする']],
 security_pace:[['安','安心できる状態を大切にする'],['穏','穏やかさを保つ'],['静','落ち着いて集中する'],['守','大切なものを守る']],
 information_decision:[['見','要点を見極める'],['集','情報を集める'],['読','情報の意味を読み解く'],['照','複数の情報を照らし合わせる']],
 personal_boundaries:[['境','適切な境界を意識する'],['間','心地よい距離を保つ'],['尊','互いの領域を尊重する'],['守','自分の領域を守る']]
};

const CLUSTER_KANJI = {
 inquiry_structure:['探','究','理','察','識'],creation_change:['創','想','拓','新'],planning_outlook:['計','策','先','整'],execution_improvement:['行','進','遂','磨','貫'],autonomy_decision:['自','律','志','選'],interpersonal_understanding:['聴','心','察','和','調'],expression_collaboration:['伝','結','響','協'],achievement_results:['成','達','実','標'],growth_learning:['学','伸','育','開'],integrity_consistency:['誠','真','信','芯','義'],recognition_orientation:['認','輝','証'],security_pace:['安','穏','静','守'],information_decision:['見','集','読','照'],personal_boundaries:['境','間','尊','守']
};
const GENERIC_FALLBACK = [['芯','自分の軸を保つ'],['拓','可能性を切り開く'],['結','異なるものを結び付ける']];

function normalizedFeatureStrength(feature){return feature?.strength==null?null:Math.max(0,Math.min(100,feature.strength*25));}
function buildCandidates(clusters){
 const sorted=clusters.filter(c=>c.score!==null && c.core_feature_count>0).sort((a,b)=>b.score-a.score||b.evidence_count-a.evidence_count);
 const candidates=[];
 for(const c of sorted){
  // A one-item feature can suggest a candidate, but is marked as limited evidence.
  for(const [kanji,meaning] of (KANJI_DICTIONARY[c.id]||[])){
   candidates.push({kanji,meaning,cluster_id:c.id,cluster_name:c.name,score:c.score,evidence_count:c.evidence_count,confidence:c.confidence,feature_ids:c.core_feature_ids,source_question_ids:c.evidence_question_ids});
  }
 }
 return candidates;
}
function semanticOverlap(a,b){
 const pairs=[['探','究'],['探','察'],['究','理'],['創','想'],['計','策'],['先','計'],['行','進'],['遂','貫'],['自','律'],['聴','察'],['心','和'],['伝','響'],['成','達'],['学','伸'],['誠','真'],['信','芯'],['安','穏'],['見','読'],['境','間'],['守','境'],['守','安']];
 return pairs.some(([x,y])=>(a===x&&b===y)||(a===y&&b===x));
}
function chooseDistinct(candidates){
 const selected=[];
 // First pass: prefer three different evidence clusters and non-overlapping meanings.
 for(const c of candidates){
  if(selected.some(s=>s.kanji===c.kanji||semanticOverlap(s.kanji,c.kanji))) continue;
  if(selected.some(s=>s.cluster_id===c.cluster_id)) continue;
  selected.push(c);
  if(selected.length===3) return selected;
 }
 // Second pass: when fewer than three clusters have evidence, allow multiple
 // kanji from the same strongest cluster rather than suppressing the title.
 for(const c of candidates){
  if(selected.some(s=>s.kanji===c.kanji)) continue;
  selected.push(c);
  if(selected.length===3) return selected;
 }
 return selected;
}
function paletteFor(selected){
 const ids=new Set(selected.map(x=>x.cluster_id));
 if(ids.has('creation_change')&&ids.has('inquiry_structure')) return {name:'星彩クリスタル',colors:['#75BDE8','#B9A7E8','#E8D9F5'],concept:'知性と創造性が交差する透明感のある色彩'};
 if(ids.has('execution_improvement')&&ids.has('achievement_results')) return {name:'暁光アンバー',colors:['#E9B86B','#E9D9A8','#B8D6D0'],concept:'前進と実現を感じさせる温かな色彩'};
 if(ids.has('interpersonal_understanding')&&ids.has('expression_collaboration')) return {name:'共鳴オパール',colors:['#86CFC6','#B7B5E8','#F0D6E7'],concept:'理解とつながりを表す柔らかな色彩'};
 if(ids.has('integrity_consistency')&&ids.has('autonomy_decision')) return {name:'深碧ジェイド',colors:['#75B9AA','#9DCFC5','#D9E8D9'],concept:'信念と自律を表す落ち着いた色彩'};
 return {name:'個性の光彩',colors:['#8CBFE0','#B9B0DD','#E5D8EA'],concept:'選出された特徴を調和させた専用色彩'};
}

export function buildPersonalEmblem(analysis,providedClusters=null){
 const clusters=providedClusters||buildClusters(analysis);
 const candidates=buildCandidates(clusters);
 const selected=chooseDistinct(candidates);
 const enough=selected.length===3;
 const finalSelection=enough?selected:GENERIC_FALLBACK.map(([kanji,meaning],index)=>({kanji,meaning,cluster_id:'answer_insufficient_fallback',cluster_name:'回答根拠不足時の補助候補',score:null,evidence_count:0,confidence:'insufficient',feature_ids:[],source_question_ids:[]}));
 const palette=paletteFor(finalSelection);
 const leading=finalSelection;
 const narrative=enough
  ?`「${leading.map(x=>x.kanji).join('')}」は、${leading.map(x=>`${x.kanji}（${x.meaning}）`).join('、')}という、回答に表れた3つの特徴を組み合わせた個性の象徴です。3文字に順位はなく、組み合わせとして表示しています。`
  :'回答から有効な特徴を十分に抽出できなかったため、漢字3文字は補助的な組み合わせとして表示しています。';
 const status=enough?'provisional':'fallback';
 const design=buildEmblemDesign(clusters,enough?'provisional':'fallback',analysis);
 return {schema_version:'1.2.0',status,title:leading.map(x=>x.kanji).join(''),kanji:leading,palette,narrative,design,selection_method:'回答根拠のある特徴クラスターから3文字を選出。まず異なるクラスターを優先し、候補が足りない場合は同じクラスター内の異なる漢字で補完します。順位付けではなく、回答に表れた特徴の組み合わせです。',limitations:['漢字の選出はMyPinto独自の表現ルールによるもので、標準化された心理尺度ではありません。','回答から有効な特徴を抽出できない場合に限り、補助的な3文字を表示します。','色名・配色は象徴的なデザイン表現であり、心理特性を測定するものではありません。'],candidate_count:candidates.length,clusters_used:[...new Set(leading.map(x=>x.cluster_id))],clusters};
}
