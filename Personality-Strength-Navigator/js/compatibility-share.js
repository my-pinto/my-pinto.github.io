// 個人情報を含めず、回答値だけを本人の操作で共有するためのローカルコード。
const ALLOWED_STATUS = new Set(['no_experience','no_opportunity','uncertain','context_dependent','declined']);
const ID_PATTERN = /^(A0[1-8]|X0[1-4]|T0[1-8]|M0[1-8]|N0[1-8]|V0[1-8]|BH0[1-8]|EF0[1-8])$/;
export function encodeCompatibilityAnswers(answerMap){
  const clean={};
  for(const [id,a] of Object.entries(answerMap||{})){
    if(!ID_PATTERN.test(id)) continue;
    if(Number.isInteger(a)&&a>=0&&a<=4) clean[id]={status:'scored',value:a};
    else if(a&&a.status&&ALLOWED_STATUS.has(a.status)) clean[id]={status:a.status,value:null};
  }
  if(Object.keys(clean).length<20) throw new Error('共有コードを作るには、20問以上の有効な回答が必要です。');
  const raw=JSON.stringify({v:1,a:clean});
  return 'MP1-'+btoa(raw).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
}
export function decodeCompatibilityAnswers(code){
  if(typeof code!=='string'||!/^MP1-[A-Za-z0-9_-]+$/.test(code.trim())) throw new Error('共有コードの形式が正しくありません。');
  let payload;
  try{const b64=code.trim().slice(4).replace(/-/g,'+').replace(/_/g,'/');payload=JSON.parse(atob(b64));}catch{throw new Error('共有コードを読み取れません。コピー漏れがないか確認してください。');}
  if(payload?.v!==1||!payload.a||typeof payload.a!=='object'||Array.isArray(payload.a)) throw new Error('対応していない共有コードです。');
  const clean={};
  for(const [id,a] of Object.entries(payload.a)){
    if(!ID_PATTERN.test(id)||!a||typeof a!=='object') continue;
    if(a.status==='scored'&&Number.isInteger(a.value)&&a.value>=0&&a.value<=4) clean[id]={status:'scored',value:a.value};
    else if(ALLOWED_STATUS.has(a.status)) clean[id]={status:a.status,value:null};
  }
  if(Object.keys(clean).length<20) throw new Error('有効な回答が少なすぎるため比較できません。');
  return clean;
}
