import { analyzeAnswers } from './analysis-engine.js';
import { buildClusters } from './cluster-engine.js';
import { buildPersonalEmblem } from './emblem-engine.js';
import { buildHumanMap } from './visualizations/human-map.js';
import { buildDomainProfile } from './visualizations/domain-profile.js';
export { comparePersonalityProfiles } from './compatibility-engine.js';

// 診断結果を一か所で構築し、各表示パーツが同じ解析結果を参照する。
export function buildPersonalityProfile(answerMap){
 const analysis=analyzeAnswers(answerMap);
 const clusters=buildClusters(analysis);
 const humanMap=buildHumanMap(analysis);
 const emblem=buildPersonalEmblem(analysis,clusters);
 const domains=buildDomainProfile(analysis);
 return {
  version:'profile-v1',
  analysis,
  clusters,
  emblem,
  human_map:humanMap,
  domains,
  answer_count:analysis.answer_count,
  interpretation:{
   is_self_report:true,
   is_medical_assessment:false,
   is_objective_ability_test:false,
   note:'本人の回答に基づく自己理解のための整理です。異なる領域の得点を混ぜず、回答根拠が不足する特徴は無理に補いません。'
  }
 };
}

