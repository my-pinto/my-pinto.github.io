export function buildCompatibilityNarrative(comparison){
 if(comparison?.similarity_score===null||comparison?.similarity_score===undefined) return {status:'pending',title:'比較根拠を確認できません',subtitle:'双方の回答根拠がそろった後に参考情報を表示します。',highlights:[],differences:[],prompts:['どのような場面で考え方が似ている、または違うと感じるか話してみましょう。']};
 const score=comparison.similarity_score;
 const title=score>=85?'似ている傾向が多く見られます':score>=65?'共通点と違いの両方が見られます':'異なる傾向が比較的多く見られます';
 const subtitle='これは回答傾向の一部を比べた参考情報です。人間関係の相性や将来を予測するものではありません。';
 const prompts=['意見が分かれたとき、互いが何を重視しているのか具体例を交えて話してみましょう。','一緒に取り組みやすいことと、別々に進めた方がよいことを確認してみましょう。'];
 return {status:'estimated',title,subtitle,highlights:comparison.highlights||[],differences:comparison.differences||[],prompts};
}
