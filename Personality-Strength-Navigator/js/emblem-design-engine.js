// 回答根拠のある特徴を、個性紋章の幾何学造形へ翻訳する決定論的デザインエンジン。
// 造形は象徴表現であり、心理測定・能力判定ではない。
const ARCHETYPES = {
 inquiry_structure:{outline:'precision-orbit',pattern:'concentric-grid',flow:'inward-orbit',metal:'titanium-silver',glow:['top','center','lower'],hue:['#58B9E8','#7C8FEA','#B9D9F2']},
 information_decision:{outline:'precision-orbit',pattern:'radial-grid',flow:'scanning-arcs',metal:'platinum-glass',glow:['left','center','right'],hue:['#58C7D8','#668ED5','#B8E4E8']},
 creation_change:{outline:'open-orbit',pattern:'asymmetric-facets',flow:'expanding-wave',metal:'iridescent-titanium',glow:['upper-left','center','lower-right'],hue:['#9A83E8','#D17BCB','#70C7E8']},
 planning_outlook:{outline:'octagonal-frame',pattern:'layered-grid',flow:'ordered-orbits',metal:'brushed-platinum',glow:['top','four-corners'],hue:['#719ACD','#8AAFD0','#C7D8EA']},
 execution_improvement:{outline:'radial-shield',pattern:'radial-spokes',flow:'outward-beams',metal:'dark-titanium',glow:['center','outer-nodes'],hue:['#E5A65D','#D98B73','#E8D39A']},
 autonomy_decision:{outline:'independent-orbits',pattern:'central-axis',flow:'separate-trajectories',metal:'satin-titanium',glow:['center','upper-node'],hue:['#55B6A9','#6B9FCE','#B5DCD4']},
 interpersonal_understanding:{outline:'interlocking-rings',pattern:'woven-lattice',flow:'interwoven-flow',metal:'pearl-titanium',glow:['left','right','center'],hue:['#5CBFC0','#8F9DE0','#D5A8D0']},
 expression_collaboration:{outline:'interlocking-rings',pattern:'crossing-arcs',flow:'cross-current',metal:'polished-alloy',glow:['left','right','upper'],hue:['#5AAFD6','#9D8EDC','#D2A8D8']},
 achievement_results:{outline:'radial-shield',pattern:'target-rings',flow:'focused-beam',metal:'champagne-titanium',glow:['center','top','bottom'],hue:['#D8A65C','#B9A16E','#E6D4A5']},
 growth_learning:{outline:'spiral-orbit',pattern:'ascending-facets',flow:'ascending-spiral',metal:'iridescent-glass-metal',glow:['lower-left','center','upper-right'],hue:['#67BDA9','#75A9D9','#B9A7E5']},
 integrity_consistency:{outline:'balanced-diamond',pattern:'symmetry-axis',flow:'steady-axis',metal:'brushed-steel',glow:['vertical-axis'],hue:['#4FA99A','#699BB4','#B5D4D0']},
 recognition_orientation:{outline:'star-orbit',pattern:'radiant-facets',flow:'radiating-pulse',metal:'polished-platinum',glow:['center','outer-star'],hue:['#D9A5C8','#9B91DA','#E5C2D8']},
 security_pace:{outline:'nested-circle',pattern:'soft-layered-rings',flow:'slow-circular-flow',metal:'satin-ceramic-titanium',glow:['inner-ring','lower-center'],hue:['#79AFC1','#91B9B0','#C5D9DC']},
 personal_boundaries:{outline:'nested-frame',pattern:'protected-core',flow:'contained-orbit',metal:'graphite-titanium',glow:['inner-frame','center'],hue:['#6E9BB9','#7E9ABF','#B7C8DA']}
};
const DEFAULT={outline:'precision-orbit',pattern:'concentric-grid',flow:'balanced-orbit',metal:'titanium-silver',glow:['center'],hue:['#6EAED0','#8F9ED4','#C6D8E8']};
const clamp=(n,min,max)=>Math.max(min,Math.min(max,n));
export function buildEmblemDesign(clusters=[],status='provisional'){
 const ranked=(clusters||[]).filter(c=>Number.isFinite(c.score)&&c.score!==null&&c.core_feature_count>0).slice().sort((a,b)=>b.score-a.score||b.evidence_count-a.evidence_count);
 const lead=ranked[0],second=ranked[1];
 if(!lead||status!=='provisional')return {version:'emblem-design-v1',status:'held',...DEFAULT,outline:'nested-circle',pattern:'quiet-rings',flow:'low-energy-orbit',metal:'soft-titanium',glow:['center'],glow_intensity:0.18,colors:DEFAULT.hue,lead_cluster:null,secondary_cluster:null,uniqueness:'held'};
 const a=ARCHETYPES[lead.id]||DEFAULT,b=second?(ARCHETYPES[second.id]||DEFAULT):DEFAULT;
 const gap=second?Math.abs(lead.score-second.score):30;
 const support=clamp((lead.evidence_count||0)/4,0,1);
 const mix=clamp((second?.score??lead.score)/100,0.25,0.9);
 // 主特徴が外形・内側パターン・金属質感を決定。副特徴は光の流れと配色に反映。
 const colors=[a.hue[0],b.hue[1]||a.hue[1],a.hue[2]];
 const glowIntensity=clamp(0.28+support*0.42+Math.min(gap,35)/100,0.28,0.85);
 return {version:'emblem-design-v1',status:'generated',outline:a.outline,pattern:a.pattern,flow:b.flow||a.flow,metal:a.metal,glow:[...new Set([...a.glow,...(b.glow||[])])].slice(0,5),glow_intensity:Math.round(glowIntensity*100)/100,colors,lead_cluster:lead.id,secondary_cluster:second?.id||null,lead_score:lead.score,secondary_score:second?.score??null,confidence:lead.confidence||'limited_self_report',uniqueness:second?`${lead.id}+${second.id}`:lead.id,secondary_mix:mix,design_axes:{outer_contour:a.outline,inner_geometry:a.pattern,light_flow:b.flow||a.flow,material:a.metal,palette:colors,glow_positions:[...new Set([...a.glow,...(b.glow||[])])].slice(0,5)}};
}
