import { buildCompatibilityNarrative } from './compatibility-narrative.js';
const cases=[
 [{similarity_score:86,axes:[{name:'価値観',score:90},{name:'動機',score:82},{name:'行動',score:45}]},'共鳴のきらめき'],
 [{similarity_score:69,axes:[{name:'価値観',score:80},{name:'行動',score:65}]},'重なり合う光'],
 [{similarity_score:53,axes:[{name:'価値観',score:55},{name:'環境',score:50}]},'それぞれの彩り'],
 [{similarity_score:35,axes:[{name:'価値観',score:35},{name:'環境',score:40}]},'異なる個性の響き']
];
for(const [input,title] of cases){const r=buildCompatibilityNarrative(input);if(r.title!==title)throw new Error(`Expected ${title}, got ${r.title}`);if(!Array.isArray(r.prompts)||!r.prompts.length)throw new Error('Conversation prompts missing');}
if(buildCompatibilityNarrative({similarity_score:null}).status!=='insufficient')throw new Error('Insufficient evidence must be held');
console.log('PASS compatibility narrative: 4 bands, conversation prompts, insufficient hold');
