const VERSION='mp13';
export function encodeCompatibilityAnswers(answerMap={}){
 const payload={v:VERSION,a:answerMap};
 const json=JSON.stringify(payload);
 const bytes=new TextEncoder().encode(json);
 let binary='';bytes.forEach(b=>binary+=String.fromCharCode(b));
 return btoa(binary).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
}
export function decodeCompatibilityAnswers(code){
 if(typeof code!=='string'||!code.trim()) throw new Error('共有コードを入力してください。');
 try{
  const normalized=code.trim().replace(/-/g,'+').replace(/_/g,'/');
  const binary=atob(normalized+'='.repeat((4-normalized.length%4)%4));
  const bytes=Uint8Array.from(binary,c=>c.charCodeAt(0));
  const payload=JSON.parse(new TextDecoder().decode(bytes));
  if(payload.v!==VERSION||!payload.a||typeof payload.a!=='object') throw new Error('この共有コードは現在の診断仕様に対応していません。');
  return payload.a;
 }catch(error){throw new Error(error.message==='この共有コードは現在の診断仕様に対応していません。'?error.message:'共有コードを読み取れませんでした。入力内容を確認してください。');}
}
