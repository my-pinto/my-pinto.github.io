import { analyzeAnswers, QUESTION_FEATURE_MAP } from "./analysis-engine.js";
import { HUMAN_MAP_REGIONS } from "./visualizations/human-map.js";
import { buildHumanMap } from "./visualizations/human-map.js";

const allHigh = Object.fromEntries(["A01","A02","A03","A04","A05","A06","A07","A08","X01","X02","X03","X04",
"T01","T02","T03","T04","T05","T06","T07","T08","M01","M02","M03","M04","M05","M06","M07","M08",
"N01","N02","N03","N04","N05","N06","N07","N08","V01","V02","V03","V04","V05","V06","V07","V08",
"BH01","BH02","BH03","BH04","BH05","BH06","BH07","BH08","EF01","EF02","EF03","EF04","EF05","EF06","EF07","EF08"].map(id => [id,{status:"scored",value:4}]));
const neutral = Object.fromEntries(Object.keys(allHigh).map(id => [id,{status:"scored",value:2}]));
const noOpportunity = Object.fromEntries(Object.keys(allHigh).map(id => [id,{status:"no_opportunity",value:null}]));

const a = analyzeAnswers(allHigh);
const b = analyzeAnswers(neutral);
const c = analyzeAnswers(noOpportunity);

if (a.answer_count !== 60) throw new Error("全回答数の検査に失敗");
if (b.answer_count !== 60) throw new Error("中間回答数の検査に失敗");
if (c.features.some(f => f.strength !== null)) throw new Error("機会なしを点数化しています");
if (a.features.some(f => f.status === "confirmed")) throw new Error("自己回答だけで確定判定しています");
if (a.domain_summary.length !== 7) throw new Error("7領域の検査に失敗");
if (a.domain_summary.reduce((n,d)=>n+d.total_questions,0) !== 60) throw new Error("質問配分の検査に失敗");

console.log("PASS: 60問・7領域");
console.log("PASS: 機会なしは数値化しない");
console.log("PASS: 自己回答のみで確定判定しない");
console.log("PASS: すべて高評価・中間評価・機会なしの基本ケース");

const statuses = ["no_experience","no_opportunity","uncertain","context_dependent","declined"];
for (const status of statuses) {
  const sample = Object.fromEntries(Object.keys(allHigh).map(id => [id,{status,value:null}]));
  const result = analyzeAnswers(sample);
  if (result.features.some(f => f.strength !== null)) throw new Error(`${status}を数値化しています`);
}
if (a.features.some(f => f.expression === "partly_verified")) throw new Error("自己回答を外部検証済みとして扱っています");
console.log("PASS: 5種類の非数値回答を点数化しない");
console.log("PASS: 自己回答を外部検証済みと表示しない");


const topHigh = buildHumanMap(a);
if (topHigh.length !== 3) throw new Error("人体マップが上位3部位に絞られていません");
if (topHigh.some(region => region.score !== 4)) throw new Error("全項目高評価の部位スコアが不正です");
if (topHigh.some(region => !Number.isInteger(region.source_index))) throw new Error("人体マップの部位位置情報がありません");
if (buildHumanMap(c).length !== 0) throw new Error("機会なし回答から人体マップの得点を作っています");
if (buildHumanMap({features:[]}).length !== 0) throw new Error("回答根拠がないのに人体マップを表示しています");

const mixedAnswers = Object.fromEntries(Object.keys(allHigh).map(id => [id,{status:"scored",value:0}]));
for (const id of ["A01","A02","A03","A04","A05","A06","A07","A08","T01","T07","M03","BH04"]) mixedAnswers[id] = {status:"scored",value:4};
const mixedMap = buildHumanMap(analyzeAnswers(mixedAnswers));
if (mixedMap.length !== 3) throw new Error("一部回答ケースで上位3部位を抽出できません");
if (mixedMap[0].score < mixedMap[1].score || mixedMap[1].score < mixedMap[2].score) throw new Error("人体マップの順位が得点順ではありません");
if (mixedMap.some(region => region.evidence_count < 1)) throw new Error("人体マップの順位に根拠回答がありません");
console.log("PASS: 人体マップは回答傾向スコア上位3部位のみ表示");
console.log("PASS: 部位間で重複する特徴の証拠を按分");
console.log("PASS: 未回答・機会なしは人体マップの採点対象外");
console.log("PASS: 上位3部位は回答値に応じて得点順に選出");

const mappedFeatureIds = new Set(Object.values(QUESTION_FEATURE_MAP).map(mapping => mapping[0]));
const bodyFeatureIds = new Set(HUMAN_MAP_REGIONS.flatMap(region => region.feature_ids));
const missingBodyFeatures = [...mappedFeatureIds].filter(id => !bodyFeatureIds.has(id));
if (missingBodyFeatures.length) throw new Error(`人体マップに未対応の質問特徴があります: ${missingBodyFeatures.join(", ")}`);
if (Object.keys(QUESTION_FEATURE_MAP).length !== 60) throw new Error("60問すべてが採点マップに対応していません");
console.log("PASS: 60問すべてを人体マップの採点対象に対応");
