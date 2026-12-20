import { BODY_PARTS } from '../questions.js';
export function buildHumanMap(analysis){
 const ranked = analysis.ranked_body || [];
 const byId = new Map((analysis.body||[]).map(p=>[p.id,p]));
 return {
  version:'human-map-13-v1',
  regions:BODY_PARTS.map((part,index)=>{
   const source=byId.get(part.id);
   const rank=ranked.find(x=>x.id===part.id);
   return {...part,source_index:index,score:source?.score??null,rank_score:source?.rank_score??source?.score??null,raw_sum:source?.raw_sum??null,valid_count:source?.valid_count??0,eligible_for_rank:!!source?.eligible_for_rank,rank:rank?.rank??null,rank_label:rank?.rank_label??null,selected:!!rank};
  }),
  ranked_regions:ranked.map(p=>p.id),
  neural_network_overlay:{enabled:false,rankable:false,description:'独立した採点部位・順位には含めません。'}
 };
}
