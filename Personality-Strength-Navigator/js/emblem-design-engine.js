// MyPinto 1,024-pattern emblem system. Deterministic, profile-derived visual identity.
// The emblem is a symbolic design, not a psychological or objective ability measure.
const clamp=(n,min,max)=>Math.max(min,Math.min(max,n));
const ARCHETYPE_PALETTES={
 inquiry_structure:['#3B78B8','#75C6E8','#C8E7F5'],information_decision:['#176F91','#42C5D2','#B5F0E9'],
 creation_change:['#744BC2','#C16FE0','#F0B5E8'],planning_outlook:['#526FA8','#8CAEDB','#D7E6F7'],
 execution_improvement:['#B65A35','#F0A04C','#F8D99A'],autonomy_decision:['#247D73','#56C7B2','#C0EEE0'],
 interpersonal_understanding:['#287E9C','#62C9C4','#E0B9DC'],expression_collaboration:['#4E63B5','#A28BE5','#E8B9DB'],
 achievement_results:['#9C671D','#E3B34E','#F6E3A9'],growth_learning:['#367D61','#78C69B','#C6E9D5'],
 integrity_consistency:['#355E70','#6EA6B7','#D1E3E8'],recognition_orientation:['#98518B','#D78AC1','#F5D0E5'],
 security_pace:['#477C91','#91C0C9','#DCEBED'],personal_boundaries:['#465A78','#849CBF','#D4DFEF']
};
const PALETTES=[
 ['#174B86','#55B5E8','#D9F4FF'],['#741F3D','#D65B78','#FFE0E8'],['#155D4A','#51B991','#D5F6E8'],['#4C287F','#A27AE0','#E9DCFF'],
 ['#8A5A13','#E4B64F','#FFF0BF'],['#3B4658','#AAB7C8','#F2F6FC'],['#075C70','#39B8C8','#D1FAFA'],['#874B27','#DB9562','#FBE2C8']
];
const SHAPES=[
 {name:'orbital',path:'M110 12C158 12 198 52 198 100S158 188 110 188 22 148 22 100 62 12 110 12Z'},
 {name:'octagonal',path:'M72 10H148L200 62V138L148 190H72L20 138V62Z'},
 {name:'diamond',path:'M110 8L198 100 110 192 22 100Z'},
 {name:'crest',path:'M110 8L184 34L194 104Q184 164 110 192Q36 164 26 104L36 34Z'},
 {name:'starburst',path:'M110 8L132 58L184 36L162 88L202 110L162 132L184 184L132 162L110 192L88 162L36 184L58 132L18 110L58 88L36 36L88 58Z'},
 {name:'hexagonal',path:'M110 8L180 48V152L110 192L40 152V48Z'},
 {name:'quatrefoil',path:'M110 12C132 12 145 25 145 45C165 25 195 35 195 58C195 80 182 93 162 100C182 107 195 120 195 142C195 165 165 175 145 155C145 175 132 188 110 188C88 188 75 175 75 155C55 175 25 165 25 142C25 120 38 107 58 100C38 93 25 80 25 58C25 35 55 25 75 45C75 25 88 12 110 12Z'},
 {name:'architectural',path:'M48 10H172L202 40V160L172 190H48L18 160V40Z'}
];
const FRAMES=[
 {name:'bezel',width:12,dash:'none',inset:0},
 {name:'segmented',width:8,dash:'17 5',inset:7},
 {name:'cornered',width:7,dash:'4 7',inset:12},
 {name:'orbit',width:5,dash:'2 9',inset:4},
 {name:'double',width:10,dash:'none',inset:10},
 {name:'dotted',width:6,dash:'1 8',inset:5},
 {name:'stepped',width:9,dash:'22 4 4 4',inset:8},
 {name:'halo',width:4,dash:'none',inset:15}
];
const BACKGROUNDS=[
 {name:'aurora',kind:'radial',stops:['#F8FCFF','#C9E4F6','#739CCB']},
 {name:'nocturne',kind:'radial',stops:['#24324E','#465B83','#111B31']},
 {name:'opal',kind:'linear',stops:['#FFF9F4','#E8D9F3','#C7E5E8']},
 {name:'ember',kind:'linear',stops:['#FFF6E8','#F0CDA4','#C77D65']}
];
const MOTIFS=['radial','lattice','faceted','flowing'];
const MATERIALS=['optical-glass','enamel','polished-metal','holographic'];
function hashString(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function profileSignature(clusters,analysis){
 const c=(clusters||[]).map(x=>`${x.id}:${x.score==null?'x':Math.round(x.score/4)}:${x.evidence_count||0}`).join('|');
 const f=(analysis?.features||[]).map(x=>`${x.id}:${x.strength==null?'x':Math.round(x.strength*2)}:${x.confidence||''}`).sort().join('|');
 return `${c}#${f}`;
}
function materialFor(lead,second,index){
 const group=['inquiry_structure','information_decision','planning_outlook'].includes(lead)?0:
  ['creation_change','growth_learning','recognition_orientation'].includes(lead)?1:
  ['execution_improvement','achievement_results'].includes(lead)?2:3;
 const secondaryShift=second&&second!==lead?1:0;
 return MATERIALS[(group+secondaryShift+(index%2))%MATERIALS.length];
}
function blendHex(a,b,t){const toRgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));const A=toRgb(a),B=toRgb(b);return '#'+A.map((v,i)=>Math.round(v*(1-t)+B[i]*t).toString(16).padStart(2,'0')).join('')}
function paletteFor(leadId,index){
 const base=ARCHETYPE_PALETTES[leadId]||PALETTES[index%PALETTES.length];
 return index%3===0?base:PALETTES[(index+Math.floor(index/8))%PALETTES.length];
}
export function buildEmblemDesign(clusters=[],status='provisional',analysis=null){
 const ranked=(clusters||[]).filter(c=>Number.isFinite(c.score)&&c.score!==null&&c.core_feature_count>0).slice().sort((a,b)=>b.score-a.score||b.evidence_count-a.evidence_count);
 const lead=ranked[0],second=ranked[1];
 if(!lead||status!=='provisional')return {version:'emblem-design-v3',status:'held',outline:'octagonal',shape_family:'octagonal',pattern:'quiet-rings',flow:'low-energy-orbit',metal:'soft-titanium',glow:['center'],glow_intensity:.18,colors:['#6E8CA8','#9DB5CA','#DCE8F2'],uniqueness:'held',design_index:null};
 const index=hashString(profileSignature(ranked,analysis))>>>22;
 // 8 silhouettes × 8 frame constructions × 4 backgrounds × 4 inner geometries = 1,024.
 const shapeId=index%8,frameId=Math.floor(index/8)%8,bgId=Math.floor(index/64)%4,motifId=Math.floor(index/256)%4;
 const shape=SHAPES[shapeId],frame=FRAMES[frameId],bg=BACKGROUNDS[bgId],pattern=MOTIFS[motifId];
 const secondary=second?.id||lead.id,material=MATERIALS[Math.floor(index/2)%MATERIALS.length],colors=paletteFor(lead.id,index);
 const backgroundStops=bg.stops.map((stop,i)=>blendHex(stop,colors[i],.42));
 const flow=['inward-orbit','cross-current','ascending-wave','radiating-beam'][Math.floor(index/4)%4];
 const glowOptions=['top','center','bottom','left','right','upper-left','lower-right','upper-right','lower-left'];
 const glow=[glowOptions[(index>>2)%glowOptions.length],glowOptions[(index>>5)%glowOptions.length],glowOptions[(index>>7)%glowOptions.length]];
 const glowIntensity=clamp(.3+(lead.evidence_count||0)*.055,.3,.82);
 return {version:'emblem-design-v3',status:'generated',design_index:index,design_code:`MP-${String(index+1).padStart(4,'0')}`,
  outline:shape.name,shape_family:shape.name,outline_path:shape.path,pattern,flow,
  frame_style:frame.name,frame_width:frame.width,frame_dash:frame.dash,frame_inset:frame.inset,
  background_style:bg.name,background_kind:bg.kind,background_stops:backgroundStops,background_variant:(index>>1)%8,background_angle:(index*37)%360,
  material,metal:material,glow,glow_intensity:Math.round(glowIntensity*100)/100,colors,
  lead_cluster:lead.id,secondary_cluster:secondary,lead_score:lead.score,secondary_score:second?.score??null,
  confidence:lead.confidence||'limited_self_report',uniqueness:`${index}:${lead.id}:${secondary}`,
  design_axes:{silhouette:shape.name,frame:frame.name,background:bg.name,inner_geometry:pattern,material,palette:colors,light_flow:flow,glow_positions:glow},
  similarity_guard:{system:'1024 deterministic visual signatures',signature:index,requires_rendered_similarity_audit:true}};
}
