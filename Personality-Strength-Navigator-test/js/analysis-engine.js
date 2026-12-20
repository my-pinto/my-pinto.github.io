import { BODY_PARTS, BODY_QUESTIONS, SUPPLEMENTAL_DOMAINS, SUPPLEMENTAL_QUESTIONS, RESPONSE_STATUSES } from './questions.js';

function unpackAnswer(raw) {
  if (raw && typeof raw === 'object') {
    const status = raw.status || (Number.isInteger(raw.value) ? 'scored' : null);
    if (status && status !== 'scored') return {status, value:null};
    const value = Number(raw.value);
    return Number.isInteger(value) && value >= 1 && value <= 5 ? {status:'scored',value} : {status:'unanswered',value:null};
  }
  const value = Number(raw);
  return Number.isInteger(value) && value >= 1 && value <= 5 ? {status:'scored',value} : {status:'unanswered',value:null};
}

export function normalizeAnswers(answerMap = {}) {
  const normalized = {};
  for (const q of [...BODY_QUESTIONS,...SUPPLEMENTAL_QUESTIONS]) {
    const a = unpackAnswer(answerMap[q.id]);
    normalized[q.id] = RESPONSE_STATUSES.includes(a.status) || a.status === 'scored' ? a : {status:'unanswered',value:null};
  }
  return normalized;
}

function summarizeGroup(items, answers) {
  const values = items.map(q=>answers[q.id]).filter(a=>a.status==='scored').map(a=>a.value);
  const excluded = items.length-values.length;
  return {
    question_count:items.length, valid_count:values.length, excluded_count:excluded,
    score:values.length ? Number((values.reduce((a,b)=>a+b,0)/values.length).toFixed(2)) : null,
    raw_sum:values.reduce((a,b)=>a+b,0), complete:values.length===items.length,
    status_counts:Object.fromEntries(RESPONSE_STATUSES.map(s=>[s,items.filter(q=>answers[q.id].status===s).length]))
  };
}

export function analyzeAnswers(answerMap = {}) {
  const answers = normalizeAnswers(answerMap);
  const body = BODY_PARTS.map(part=>{
    const items = BODY_QUESTIONS.filter(q=>q.bodyPart===part.id);
    const s = summarizeGroup(items,answers);
    return {...part,...s,eligible_for_rank:s.complete,rank:null,rank_label:null};
  });
  const eligible = body.filter(x=>x.eligible_for_rank).sort((a,b)=>b.raw_sum-a.raw_sum);
  let rank = 0, previous = null;
  eligible.forEach((item,index)=>{
    if (previous === null || item.raw_sum !== previous) rank = index+1;
    item.rank = rank;
    item.rank_label = `${rank}位`;
    previous = item.raw_sum;
  });
  const ranked = eligible.filter(x=>x.rank<=3);
  const supplemental = SUPPLEMENTAL_DOMAINS.map(domain=>{
    const items = SUPPLEMENTAL_QUESTIONS.filter(q=>q.domain===domain.id);
    return {id:domain.id,name:domain.name,interpretation:domain.interpretation,question_count:items.length,...summarizeGroup(items,answers),scale_labels:domain.scaleLabels};
  });
  const scoredCount = Object.values(answers).filter(a=>a.status==='scored').length;
  const answeredCount = Object.values(answers).filter(a=>a.status!=='unanswered').length;
  return {
    version:'mypinto-13body-60q-v1', scale:{min:1,max:5},
    answer_count:answeredCount, scored_answer_count:scoredCount, total_questions:60,
    body, ranked_body:ranked, eligible_body_count:eligible.length,
    supplemental, answers,
    limitations:{body_rank_requires_all_three:true, ties_share_rank:true, supplementary_scores_separate:true, supplementary_does_not_change_body_rank:true, no_score_for_missing_or_unavailable:true}
  };
}
