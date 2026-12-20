export function buildDomainProfile(analysis){
 return (analysis.supplemental||[]).map(d=>({
  id:d.id,name:d.name,score:d.score,valid_count:d.valid_count,question_count:d.question_count,
  excluded_count:d.excluded_count,complete:d.complete,scale_labels:d.scale_labels,
  interpretation:d.interpretation,independent_score:true,affects_body_rank:false
 }));
}
