import assert from "node:assert/strict";
import {
  calculateFromSeeds,
  calculateNumberHexagram,
  calculateStrokeHexagram,
  calculateTimeHexagram,
  formatMeihuaResultText,
  getHourBranchFromTime,
  getYearBranch,
  resolveNumber
} from "../src/meihua.js";

const timeResult = calculateTimeHexagram({
  solarDate: "2024-02-10",
  timeText: "09:30"
});

assert.equal(timeResult.yearBranch.branch, "辰");
assert.equal(timeResult.yearBranch.number, 5);
assert.equal(timeResult.lunar.month, 1);
assert.equal(timeResult.lunar.day, 1);
assert.equal(timeResult.hour.name, "巳");
assert.equal(timeResult.upper.name, "艮");
assert.equal(timeResult.lower.name, "巽");
assert.equal(timeResult.original.name, "山风蛊");
assert.equal(timeResult.mutual.first.name, "兑");
assert.equal(timeResult.mutual.second.name, "震");
assert.equal(timeResult.mutual.name, "兑震互");
assert.equal(timeResult.changed.name, "山天大畜");
assert.equal(timeResult.movingLine, 1);
assert.equal(timeResult.relation.label, "用克体");
assert.equal(timeResult.season.status, "死");
assert.equal(timeResult.season.bodyStatus, "死");
assert.equal(timeResult.season.useStatus, "旺");
assert.equal(timeResult.season.comparison.key, "use-stronger");
assert.match(timeResult.reading.headline, /山风蛊变山天大畜/);
assert.equal(timeResult.reading.points.length, 5);

const plumStoryResult = calculateFromSeeds({
  method: "时间起卦",
  source: "辰年十二月十七日申时",
  lunar: { year: 0, month: 12, day: 17, leap: false },
  upperSeed: 5 + 12 + 17,
  lowerSeed: 5 + 12 + 17 + 9,
  movingSeed: 5 + 12 + 17 + 9
});

assert.equal(plumStoryResult.upper.name, "兑");
assert.equal(plumStoryResult.lower.name, "离");
assert.equal(plumStoryResult.original.name, "泽火革");
assert.equal(plumStoryResult.changed.name, "泽山咸");
assert.equal(plumStoryResult.movingLine, 1);
assert.equal(plumStoryResult.bodyUse.body.name, "兑");
assert.equal(plumStoryResult.bodyUse.use.name, "离");
assert.equal(plumStoryResult.mutual.first.name, "巽");
assert.equal(plumStoryResult.mutual.second.name, "乾");
assert.equal(plumStoryResult.season.status, "休");
assert.equal(plumStoryResult.season.bodyStatus, "休");
assert.equal(plumStoryResult.season.useStatus, "死");
assert.equal(plumStoryResult.season.comparison.key, "body-stronger");

const numberResult45 = calculateNumberHexagram({
  digits: "45",
  timeText: "15:30"
});

assert.equal(numberResult45.upper.name, "震");
assert.equal(numberResult45.lower.name, "巽");
assert.equal(numberResult45.original.name, "雷风恒");
assert.equal(numberResult45.changed.name, "火风鼎");
assert.equal(numberResult45.movingLine, 6);

const numberResult123 = calculateNumberHexagram({
  digits: "123",
  timeText: "15:30"
});

assert.equal(numberResult123.upper.name, "乾");
assert.equal(numberResult123.lower.name, "巽");
assert.equal(numberResult123.original.name, "天风姤");
assert.equal(numberResult123.changed.name, "天水讼");
assert.equal(numberResult123.movingLine, 3);

const strokeResult = calculateStrokeHexagram({
  phrase: "雷",
  upperStrokes: 8,
  lowerStrokes: 5,
  timeText: "15:30"
});

assert.equal(strokeResult.original.name, "地风升");

const phraseStrokeResult = calculateStrokeHexagram({
  phrase: "云哲易经",
  upperStrokes: 14,
  lowerStrokes: 16,
  timeText: "15:30"
});

assert.equal(phraseStrokeResult.original.name, "水地比");

assert.equal(resolveNumber(8, 8, "卦数"), 8);
assert.equal(resolveNumber(14, 8, "卦数"), 6);
assert.equal(getHourBranchFromTime("23:15").name, "子");
assert.equal(getHourBranchFromTime("00:15").name, "子");
assert.equal(getHourBranchFromTime("01:00").name, "丑");
assert.equal(getYearBranch("2024-02-03").branch, "卯");
assert.equal(getYearBranch("2024-02-04").branch, "辰");
assert.match(formatMeihuaResultText(timeResult), /梅花易数起卦/);
assert.match(formatMeihuaResultText(timeResult), /山风蛊/);
assert.match(formatMeihuaResultText(timeResult), /断卦解读/);
assert.match(formatMeihuaResultText(plumStoryResult), /体卦休，用卦死/);

console.log("Verify passed.");
