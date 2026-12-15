import { analyzeAnswers } from "./analysis-engine.js";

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
