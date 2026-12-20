import { BODY_PARTS, BODY_QUESTIONS, SUPPLEMENTAL_DOMAINS, SUPPLEMENTAL_QUESTIONS, RESPONSE_STATUSES } from './questions.js';

// 21問の補助回答を、意味的に関連する部位の補強情報として使う。
// 1つの補助質問が複数部位に関連する場合がある。補助5領域の独立表示は行わない。
const SUPPLEMENTAL_LINKS = {
  brain: ['M02','N06','V06','BH08','EF01'],
  eyes: ['M02','N06','EF01'],
  ears: ['M07','N04','V03','EF02'],
  mouth_throat: ['M06','M07','V08','EF02'],
  chest: ['N01','N04','V05'],
  abdomen: ['M01','M02','M04','M06','M07','N02','N06','V06','EF03'],
  shoulders: ['M07','N04','V03','V08','EF02'],
  spine: ['N01','N02','V02','V03','V05','V06','V08'],
  arms: ['M01','M06','M07','N02','N06','V08','BH01','EF02','EF03'],
  hands_fingers: ['M01','M02','N06','BH06','BH08','EF04'],
  skin: ['N04','V02','EF01','EF02'],
  legs_knees: ['M02','N01','V05','V06','BH06','BH08'],
  feet: ['M01','N02','BH01','EF03']
};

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
    score:values.length ? Number((values.reduce((a,b)=>a+b,0)/values.length).toFixed(4)) : null,
    raw_sum:values.reduce((a,b)=>a+b,0), complete:values.length===items.length,
    status_counts:Object.fromEntries(RESPONSE_STATUSES.map(s=>[s,items.filter(q=>answers[q.id].status===s).length]))
  };
}

function compareNumber(a,b){
  if (a===b) return 0;
  if (a===null || a===undefined) return 1;
  if (b===null || b===undefined) return -1;
  return b-a;
}

export function analyzeAnswers(answerMap = {}) {
  const answers = normalizeAnswers(answerMap);
  const supplementalById = Object.fromEntries(SUPPLEMENTAL_QUESTIONS.map(q=>[q.id,q]));
  const body = BODY_PARTS.map(part=>{
    const items = BODY_QUESTIONS.filter(q=>q.bodyPart===part.id);
    const s = summarizeGroup(items,answers);
    const linkedItems = (SUPPLEMENTAL_LINKS[part.id]||[]).map(id=>supplementalById[id]).filter(Boolean);
    const linked = summarizeGroup(linkedItems,answers);
    const eligible = s.complete;
    // 基礎39問を93%、意味的に関連する補助回答を7%として統合。
    // 3問平均の最小刻み(1/3)より補助スコアの最大影響幅(0.28)を小さくし、
    // 補助回答だけで基礎スコアの順位を逆転させない。
    const linkedValues = linkedItems.map(q=>answers[q.id]).filter(a=>a.status==='scored').map(a=>a.value).sort((a,b)=>a-b);
    const alignment = linked.valid_count ? linked.score : s.score;
    const rankScore = eligible ? Number((s.score*0.93 + alignment*0.07).toFixed(5)) : null;
    const values = items.map(q=>answers[q.id]).filter(a=>a.status==='scored').map(a=>a.value).sort((a,b)=>a-b);
    return {
      ...part,...s,eligible_for_rank:eligible,rank:null,rank_label:null,
      base_score:s.score, supplemental_alignment_score:linked.valid_count?linked.score:null,
      supplemental_valid_count:linked.valid_count,supplemental_question_count:linked.question_count,
      supplemental_profile:linkedValues.length?{minimum:linkedValues[0],median:linkedValues[Math.floor((linkedValues.length-1)/2)],maximum:linkedValues[linkedValues.length-1],values:[1,2,3,4,5].map(v=>linkedValues.length?linkedValues.filter(x=>x===v).length/linkedValues.length:0)}:null,
      rank_score:rankScore,
      response_profile:values.length===3?{minimum:values[0],median:values[1],maximum:values[2]}:null
    };
  });
  const compareProfiles = (a,b) => {
    const av=a||[], bv=b||[], n=Math.min(av.length,bv.length);
    for(let i=0;i<n;i++){const c=compareNumber(av[i],bv[i]);if(c)return c;}
    return 0;
  };
  const eligible = body.filter(x=>x.eligible_for_rank).sort((a,b)=>
    compareNumber(a.rank_score,b.rank_score) ||
    compareProfiles(a.supplemental_profile?.values,b.supplemental_profile?.values) ||
    compareProfiles(a.response_profile?[a.response_profile.minimum,a.response_profile.median,a.response_profile.maximum]:null,b.response_profile?[b.response_profile.minimum,b.response_profile.median,b.response_profile.maximum]:null)
  );
  let rank = 0, previous = null;
  eligible.forEach((item,index)=>{
    const key = [item.rank_score,(item.supplemental_profile?.values||[]).map(v=>v.toFixed(6)).join(','),item.response_profile?.minimum,item.response_profile?.median,item.response_profile?.maximum].join('|');
    if (previous === null || key !== previous) rank = index+1;
    item.rank = rank;
    item.rank_label = `${rank}位`;
    item.rank_basis = '部位別の基本3問を93%、関連する補助回答を7%として統合。同点時は補助回答全体と基本3問の回答分布を比較。';
    previous = key;
  });
  const ranked = eligible.filter(x=>x.rank<=3);
  const supplemental = SUPPLEMENTAL_DOMAINS.map(domain=>{
    const items = SUPPLEMENTAL_QUESTIONS.filter(q=>q.domain===domain.id);
    return {id:domain.id,name:domain.name,interpretation:domain.interpretation,question_count:items.length,...summarizeGroup(items,answers),scale_labels:domain.scaleLabels};
  });
  const scoredCount = Object.values(answers).filter(a=>a.status==='scored').length;
  const answeredCount = Object.values(answers).filter(a=>a.status!=='unanswered').length;
  return {
    version:'mypinto-13body-60q-v2', scale:{min:1,max:5},
    answer_count:answeredCount, scored_answer_count:scoredCount, total_questions:60,
    body, ranked_body:ranked, eligible_body_count:eligible.length,
    supplemental, answers,
    scoring_method:{base_weight:0.93,supplemental_weight:0.07,rank_order:['integrated_score','supplemental_response_distribution_1_to_5','body_minimum','body_median','body_maximum'],supplemental_links:SUPPLEMENTAL_LINKS},
    limitations:{body_rank_requires_all_three:true, ties_share_rank:true, supplementary_scores_integrated_as_secondary_evidence:true, no_score_for_missing_or_unavailable:true, exact_profile_matches_can_still_tie:true}
  };
}
