import { encodeCompatibilityAnswers, decodeCompatibilityAnswers } from './compatibility-share.js';
const sample={};for(let i=1;i<=8;i++){sample[`A${String(i).padStart(2,'0')}`]=i%5;sample[`T${String(i).padStart(2,'0')}`]=i%5;sample[`M${String(i).padStart(2,'0')}`]=i%5;}
const code=encodeCompatibilityAnswers(sample);const decoded=decodeCompatibilityAnswers(code);
if(!code.startsWith('MP1-')||Object.keys(decoded).length!==24)throw new Error('round trip failed');
let rejected=false;try{decodeCompatibilityAnswers('not-a-code')}catch{rejected=true}if(!rejected)throw new Error('invalid code accepted');
console.log('PASS share-code round trip and invalid-code rejection');
