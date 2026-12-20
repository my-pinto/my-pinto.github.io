const PART_NAMES={brain:'脳',eyes:'目',ears:'耳',mouth_throat:'口・喉',chest:'胸',abdomen:'腹部',shoulders:'肩',spine:'背骨',arms:'腕',hands_fingers:'手・指',skin:'皮膚',legs_knees:'脚・膝',feet:'足'};
export function comparePersonalityProfiles(a,b){
 const left=a?.analysis?.body||[],right=b?.analysis?.body||[];
 const rightMap=new Map(right.map(x=>[x.id,x]));
 const axes=left.map(x=>{const y=rightMap.get(x.id);const valid=x.complete&&y?.complete;return {id:x.id,name:PART_NAMES[x.id]||x.name,score:valid?Math.max(0,100-Math.abs(x.score-y.score)*25):null,left_score:valid?x.score:null,right_score:valid?y.score:null};});
 const valid=axes.filter(x=>x.score!==null);
 if(valid.length<6) return {similarity_score:null,reason:'比較できる有効回答が十分にそろっていません。双方の回答根拠がある部位が6つ以上必要です。',axes,highlights:[],differences:[]};
 const similarity=Math.round(valid.reduce((s,x)=>s+x.score,0)/valid.length);
 return {similarity_score:similarity,reason:'双方の有効回答がそろった部位について、回答傾向の近さを参考値として比較しています。性格の相性や関係の良し悪しを判定するものではありません。',axes,highlights:valid.filter(x=>x.score>=80).sort((x,y)=>y.score-x.score).slice(0,4).map(x=>x.name),differences:valid.filter(x=>Math.abs(x.left_score-x.right_score)>=1.5).sort((x,y)=>Math.abs(y.left_score-y.right_score)-Math.abs(x.left_score-x.right_score)).slice(0,4).map(x=>x.name)};
}
