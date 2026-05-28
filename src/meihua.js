import {
  DAY_NAMES,
  EARTHLY_BRANCHES,
  HOUR_BRANCHES,
  MONTH_NAMES,
  SOLAR_MAX,
  SOLAR_MIN,
  formatLunarDate,
  formatManualLunarDate,
  parseSolarDate,
  solarToLunar,
  todayInputValue
} from "./lunar-base.js";

export {
  DAY_NAMES,
  HOUR_BRANCHES,
  MONTH_NAMES,
  SOLAR_MAX,
  SOLAR_MIN,
  formatLunarDate,
  formatManualLunarDate,
  solarToLunar,
  todayInputValue
};

export const TRIGRAMS = [
  { number: 1, key: "qian", name: "乾", image: "天", element: "金", lines: [1, 1, 1], quality: "健行、决断、开创" },
  { number: 2, key: "dui", name: "兑", image: "泽", element: "金", lines: [1, 1, 0], quality: "悦纳、沟通、交换" },
  { number: 3, key: "li", name: "离", image: "火", element: "火", lines: [1, 0, 1], quality: "显明、文书、看见" },
  { number: 4, key: "zhen", name: "震", image: "雷", element: "木", lines: [1, 0, 0], quality: "发动、惊动、起势" },
  { number: 5, key: "xun", name: "巽", image: "风", element: "木", lines: [0, 1, 1], quality: "渗透、消息、往来" },
  { number: 6, key: "kan", name: "坎", image: "水", element: "水", lines: [0, 1, 0], quality: "险阻、隐情、流动" },
  { number: 7, key: "gen", name: "艮", image: "山", element: "土", lines: [0, 0, 1], quality: "停止、门槛、边界" },
  { number: 8, key: "kun", name: "坤", image: "地", element: "土", lines: [0, 0, 0], quality: "承载、现实、成形" }
];

const HEXAGRAM_GRID = {
  乾: {
    乾: [1, "乾为天"],
    兑: [10, "天泽履"],
    离: [13, "天火同人"],
    震: [25, "天雷无妄"],
    巽: [44, "天风姤"],
    坎: [6, "天水讼"],
    艮: [33, "天山遁"],
    坤: [12, "天地否"]
  },
  兑: {
    乾: [43, "泽天夬"],
    兑: [58, "兑为泽"],
    离: [49, "泽火革"],
    震: [17, "泽雷随"],
    巽: [28, "泽风大过"],
    坎: [47, "泽水困"],
    艮: [31, "泽山咸"],
    坤: [45, "泽地萃"]
  },
  离: {
    乾: [14, "火天大有"],
    兑: [38, "火泽睽"],
    离: [30, "离为火"],
    震: [21, "火雷噬嗑"],
    巽: [50, "火风鼎"],
    坎: [64, "火水未济"],
    艮: [56, "火山旅"],
    坤: [35, "火地晋"]
  },
  震: {
    乾: [34, "雷天大壮"],
    兑: [54, "雷泽归妹"],
    离: [55, "雷火丰"],
    震: [51, "震为雷"],
    巽: [32, "雷风恒"],
    坎: [40, "雷水解"],
    艮: [62, "雷山小过"],
    坤: [16, "雷地豫"]
  },
  巽: {
    乾: [9, "风天小畜"],
    兑: [61, "风泽中孚"],
    离: [37, "风火家人"],
    震: [42, "风雷益"],
    巽: [57, "巽为风"],
    坎: [59, "风水涣"],
    艮: [53, "风山渐"],
    坤: [20, "风地观"]
  },
  坎: {
    乾: [5, "水天需"],
    兑: [60, "水泽节"],
    离: [63, "水火既济"],
    震: [3, "水雷屯"],
    巽: [48, "水风井"],
    坎: [29, "坎为水"],
    艮: [39, "水山蹇"],
    坤: [8, "水地比"]
  },
  艮: {
    乾: [26, "山天大畜"],
    兑: [41, "山泽损"],
    离: [22, "山火贲"],
    震: [27, "山雷颐"],
    巽: [18, "山风蛊"],
    坎: [4, "山水蒙"],
    艮: [52, "艮为山"],
    坤: [23, "山地剥"]
  },
  坤: {
    乾: [11, "地天泰"],
    兑: [19, "地泽临"],
    离: [36, "地火明夷"],
    震: [24, "地雷复"],
    巽: [46, "地风升"],
    坎: [7, "地水师"],
    艮: [15, "地山谦"],
    坤: [2, "坤为地"]
  }
};

const LINE_LABELS = ["初爻", "二爻", "三爻", "四爻", "五爻", "上爻"];
const GENERATES = { 木: "火", 火: "土", 土: "金", 金: "水", 水: "木" };
const CONTROLS = { 木: "土", 土: "水", 水: "火", 火: "金", 金: "木" };
const SEASON_STATUS = {
  春: { element: "木", months: [1, 2, 3], statuses: { 木: "旺", 火: "相", 水: "休", 金: "囚", 土: "死" } },
  夏: { element: "火", months: [4, 5, 6], statuses: { 火: "旺", 土: "相", 木: "休", 水: "囚", 金: "死" } },
  秋: { element: "金", months: [7, 8, 9], statuses: { 金: "旺", 水: "相", 土: "休", 火: "囚", 木: "死" } },
  冬: { element: "水", months: [10, 11, 12], statuses: { 水: "旺", 木: "相", 金: "休", 土: "囚", 火: "死" } }
};
const METHOD_LENSES = {
  时间起卦: "时间起卦重在看当下时空的气机，适合判断突发念头、临场事情和眼前局面。",
  报数起卦: "报数起卦重在看问事人当下起心动念，数字越自然，越能代表此刻的外应。",
  笔画起卦: "笔画起卦重在看文字、姓名、消息或标题本身的象，适合围绕字面信息取象。"
};
const LINE_STAGES = {
  1: {
    phase: "初起",
    meaning: "事情刚起头，先不要急着定输赢，关键在第一步是否走稳。",
    advice: "宜先探消息、试动作，少做不可回头的承诺。"
  },
  2: {
    phase: "内应",
    meaning: "事情已有内在回应，人的态度、资源配合会开始显出来。",
    advice: "宜把关系和条件讲清楚，先求稳定配合。"
  },
  3: {
    phase: "转折",
    meaning: "事情来到容易卡住的位置，进退之间最怕情绪和误判。",
    advice: "宜复核条件，暂缓硬冲，先把风险点拆开。"
  },
  4: {
    phase: "外接",
    meaning: "事情开始接触外部环境，沟通、规则和第三方影响会变重。",
    advice: "宜借势沟通，找能落地的人或渠道。"
  },
  5: {
    phase: "主位",
    meaning: "事情来到核心位置，关键人物或关键决定会左右结果。",
    advice: "宜抓重点谈条件，把决定权和时间点定清。"
  },
  6: {
    phase: "收束",
    meaning: "事情接近显形或结束，后续多看变化后的走向。",
    advice: "宜收口、复盘、留余地，不宜再把局面拉长。"
  }
};
const TRIGRAM_BY_LINE_KEY = Object.fromEntries(TRIGRAMS.map((item) => [item.lines.join(""), item]));

export function todayTimeValue(date = new Date()) {
  return `${String(date.getHours()).padStart(2, "0")}:${String(date.getMinutes()).padStart(2, "0")}`;
}

export function resolveNumber(value, modulo, label) {
  const number = Number(value);
  if (!Number.isFinite(number) || !Number.isInteger(number) || number <= 0) {
    throw new Error(`${label}应为正整数。`);
  }
  const remainder = number % modulo;
  return remainder === 0 ? modulo : remainder;
}

export function getTrigramByNumber(number) {
  const trigram = TRIGRAMS.find((item) => item.number === Number(number));
  if (!trigram) throw new Error("卦数应落在 1 至 8。");
  return trigram;
}

export function getHourBranchFromTime(timeText) {
  if (!/^\d{2}:\d{2}$/.test(timeText)) {
    throw new Error("请输入有效时间。");
  }
  const [hour, minute] = timeText.split(":").map(Number);
  if (hour < 0 || hour > 23 || minute < 0 || minute > 59) {
    throw new Error("请输入有效时间。");
  }
  const index = hour === 23 ? 1 : Math.floor((hour + 1) / 2) + 1;
  return HOUR_BRANCHES.find((item) => item.index === index);
}

export function getYearBranch(dateText) {
  const { year, month, day } = parseSolarDate(dateText);
  const beforeLiChun = month < 2 || (month === 2 && day < 4);
  const adjustedYear = beforeLiChun ? year - 1 : year;
  const branchIndex = (((adjustedYear - 4) % 12) + 12) % 12;
  const branch = EARTHLY_BRANCHES[branchIndex];

  return {
    branch,
    number: branchIndex + 1,
    adjustedYear,
    rule: "以 2月4日 作为立春近似分界"
  };
}

export function buildHexagram(upper, lower) {
  const [number, name] = HEXAGRAM_GRID[upper.name][lower.name];
  const lines = [...lower.lines, ...upper.lines];
  return { number, name, upper, lower, lines };
}

export function flipMovingLine(hexagram, movingLine) {
  const lines = hexagram.lines.slice();
  lines[movingLine - 1] = lines[movingLine - 1] ? 0 : 1;
  return buildHexagram(
    trigramFromLines(lines.slice(3, 6)),
    trigramFromLines(lines.slice(0, 3))
  );
}

export function buildMutualHexagram(hexagram) {
  const first = trigramFromLines(hexagram.lines.slice(1, 4));
  const second = trigramFromLines(hexagram.lines.slice(2, 5));

  return {
    name: `${first.name}${second.name}互`,
    first,
    second
  };
}

export function calculateTimeHexagram({ solarDate, timeText }) {
  const lunar = solarToLunar(solarDate);
  const hour = getHourBranchFromTime(timeText);
  const yearBranch = getYearBranch(solarDate);
  const upperSeed = yearBranch.number + lunar.month + lunar.day;
  const lowerSeed = upperSeed + hour.index;

  return calculateFromSeeds({
    method: "时间起卦",
    source: `${solarDate} ${timeText}`,
    lunar,
    hour,
    yearBranch,
    upperSeed,
    lowerSeed,
    movingSeed: lowerSeed
  });
}

export function calculateNumberHexagram({ digits, timeText }) {
  const groups = splitDigitSignal(digits);
  const hour = getHourBranchFromTime(timeText);
  const upperSeed = sumDigits(groups.upperDigits);
  const lowerSeed = sumDigits(groups.lowerDigits);
  const digitSum = upperSeed + lowerSeed;

  return calculateFromSeeds({
    method: "报数起卦",
    source: `报数 ${groups.digits}，${hour.name}时`,
    hour,
    digitGroups: groups,
    upperSeed,
    lowerSeed,
    movingSeed: digitSum + hour.index
  });
}

export function calculateStrokeHexagram({ upperStrokes, lowerStrokes, phrase, timeText }) {
  const upper = toPositiveInteger(upperStrokes, "上半笔画");
  const lower = toPositiveInteger(lowerStrokes, "下半笔画");
  const hour = getHourBranchFromTime(timeText);

  return calculateFromSeeds({
    method: "笔画起卦",
    source: phrase ? `字句「${phrase}」，${hour.name}时` : `上半 ${upper} 画，下半 ${lower} 画，${hour.name}时`,
    hour,
    upperSeed: upper,
    lowerSeed: lower,
    movingSeed: upper + lower + hour.index
  });
}

export function calculateFromSeeds(payload) {
  const upperNumber = resolveNumber(payload.upperSeed, 8, "上卦数");
  const lowerNumber = resolveNumber(payload.lowerSeed, 8, "下卦数");
  const movingLine = resolveNumber(payload.movingSeed, 6, "动爻数");
  const upper = getTrigramByNumber(upperNumber);
  const lower = getTrigramByNumber(lowerNumber);
  const original = buildHexagram(upper, lower);
  const changed = flipMovingLine(original, movingLine);
  const mutual = buildMutualHexagram(original);
  const bodyUse = resolveBodyUse({ upper, lower, movingLine });
  const season = payload.lunar ? resolveSeasonStatus(bodyUse, payload.lunar.month) : null;
  const relation = resolveElementRelation(bodyUse.body.element, bodyUse.use.element);

  return {
    ...payload,
    upperNumber,
    lowerNumber,
    upper,
    lower,
    movingLine,
    movingLineLabel: LINE_LABELS[movingLine - 1],
    original,
    changed,
    mutual,
    bodyUse,
    relation,
    season,
    reading: buildReading({
      relation,
      season,
      movingLine,
      original,
      changed,
      mutual,
      bodyUse,
      method: payload.method
    })
  };
}

export function formatMeihuaResultText(result) {
  const lunarLine = result.lunar ? `农历：${formatLunarDate(result.lunar)}` : "";
  const hourLine = result.hour ? `时辰：${result.hour.name}时 ${result.hour.range}` : "";
  const yearLine = result.yearBranch ? `年支：${result.yearBranch.branch}${result.yearBranch.number}` : "";

  return [
    "梅花易数起卦",
    `方法：${result.method}`,
    `来源：${result.source}`,
    yearLine,
    lunarLine,
    hourLine,
    `上卦：${result.upper.name}${result.upper.image}（${result.upperNumber}）`,
    `下卦：${result.lower.name}${result.lower.image}（${result.lowerNumber}）`,
    `动爻：${result.movingLineLabel}`,
    `本卦：第${result.original.number}卦 ${result.original.name}`,
    `互卦：二三四爻为${result.mutual.first.name}${result.mutual.first.image}，三四五爻为${result.mutual.second.name}${result.mutual.second.image}`,
    `变卦：第${result.changed.number}卦 ${result.changed.name}`,
    `体用：体为${result.bodyUse.body.name}${result.bodyUse.body.element}，用为${result.bodyUse.use.name}${result.bodyUse.use.element}`,
    `关系：${result.relation.label}`,
    result.season ? `卦气：农历${result.season.monthName}月属${result.season.seasonName}季${result.season.seasonElement}令，体卦${result.season.bodyStatus}，用卦${result.season.useStatus}` : "",
    "",
    `断卦解读：${result.reading.headline}`,
    `总断：${result.reading.summary}`,
    ...result.reading.points.map((point) => `${point.label}：${point.text}`),
    `建议：${result.reading.advice}`
  ].filter(Boolean).join("\n");
}

function trigramFromLines(lines) {
  const trigram = TRIGRAM_BY_LINE_KEY[lines.join("")];
  if (!trigram) throw new Error("卦爻组合异常。");
  return trigram;
}

function toPositiveInteger(value, label) {
  const number = Number(value);
  if (!Number.isFinite(number) || !Number.isInteger(number) || number <= 0) {
    throw new Error(`${label}应为正整数。`);
  }
  return number;
}

function splitDigitSignal(value) {
  const digits = String(value ?? "").replace(/\s+/g, "");
  if (!/^\d{2,}$/.test(digits)) {
    throw new Error("报数应为至少两位数字。");
  }

  const splitIndex = Math.floor(digits.length / 2);
  return {
    digits,
    upperDigits: digits.slice(0, splitIndex),
    lowerDigits: digits.slice(splitIndex)
  };
}

function sumDigits(digits) {
  return [...digits].reduce((sum, digit) => sum + Number(digit), 0);
}

function resolveBodyUse({ upper, lower, movingLine }) {
  const movingTrigram = movingLine <= 3 ? lower : upper;
  const stillTrigram = movingLine <= 3 ? upper : lower;
  return {
    body: stillTrigram,
    use: movingTrigram,
    movingSide: movingLine <= 3 ? "下卦发动" : "上卦发动"
  };
}

function resolveElementRelation(bodyElement, useElement) {
  if (bodyElement === useElement) {
    return {
      key: "same",
      label: "体用比和",
      tone: "steady",
      meaning: "双方同气，事情有可谈、可合、可延续的基础。",
      advice: "顺着既有条件推进，重在把节奏和边界讲清楚。"
    };
  }
  if (GENERATES[useElement] === bodyElement) {
    return {
      key: "use-generates-body",
      label: "用生体",
      tone: "support",
      meaning: "外部条件来扶主体，容易得到消息、资源或他人配合。",
      advice: "可以主动承接机会，但要把对方承诺落到具体时间与动作。"
    };
  }
  if (GENERATES[bodyElement] === useElement) {
    return {
      key: "body-generates-use",
      label: "体生用",
      tone: "drain",
      meaning: "主体向外付出，事情可成但耗力，容易先投入后见结果。",
      advice: "先定投入上限，避免为了推进而过度让步。"
    };
  }
  if (CONTROLS[useElement] === bodyElement) {
    return {
      key: "use-controls-body",
      label: "用克体",
      tone: "pressure",
      meaning: "外部条件压主体，阻力、规则或他人态度会成为关键。",
      advice: "暂缓硬推，先找制约点；重要决定留出退路。"
    };
  }
  return {
    key: "body-controls-use",
    label: "体克用",
    tone: "control",
    meaning: "主体能制约外部变量，有把握、有抓手，但也容易用力过猛。",
    advice: "适合定规则、谈条件、收束范围，语气不宜太硬。"
  };
}

function resolveSeasonStatus(bodyUse, lunarMonth) {
  const seasonEntry = Object.entries(SEASON_STATUS).find(([, item]) => item.months.includes(lunarMonth));
  const [seasonName, seasonRule] = seasonEntry || ["", { element: "", statuses: {} }];
  const bodyStatus = seasonRule.statuses[bodyUse.body.element] || "平";
  const useStatus = seasonRule.statuses[bodyUse.use.element] || "平";
  const comparison = compareSeasonStrength(bodyStatus, useStatus);

  const statusText = {
    旺: "得令有力，主体状态足，宜主动把握。",
    相: "得生相助，条件渐起，可借势而行。",
    休: "气势外泄，需省力推进，少做无效消耗。",
    囚: "被局势牵制，宜先解限制再谈结果。",
    死: "失令受克，短线不宜强行定局。",
    平: "气势平常，重在看体用关系。"
  };

  return {
    lunarMonth,
    monthName: MONTH_NAMES[lunarMonth - 1],
    seasonName,
    seasonElement: seasonRule.element,
    bodyElement: bodyUse.body.element,
    useElement: bodyUse.use.element,
    bodyStatus,
    useStatus,
    status: bodyStatus,
    comparison,
    meaning: `体卦${bodyStatus}，${statusText[bodyStatus]}用卦${useStatus}，${statusText[useStatus]}${comparison.meaning}`
  };
}

function buildReading({ relation, season, movingLine, original, changed, mutual, bodyUse, method }) {
  const lineStage = LINE_STAGES[movingLine];
  const seasonText = season ? season.meaning : "未取月令，重点看体用生克。";
  const methodLens = METHOD_LENSES[method] || "此卦以取数成象，重点看体用、动爻与变卦的连贯关系。";
  const outcome = {
    same: "双方同气，可谈可合，成事看节奏。",
    "use-generates-body": "外界来助，机会比阻力更明显。",
    "body-generates-use": "主体付出偏多，能推进但要防消耗。",
    "use-controls-body": "外部压力较强，先化阻力再求结果。",
    "body-controls-use": "主体有抓手，适合定条件、收范围。"
  }[relation.key];

  return {
    headline: `${original.name}变${changed.name}，${relation.label}。${outcome}`,
    summary: `${methodLens}${original.name}看当前局面，${mutual.name}看中间暗线，${changed.name}看后续变化。${relation.meaning}${lineStage.meaning}`,
    advice: `${relation.advice}${seasonText}${lineStage.advice}`,
    points: [
      {
        label: "本卦",
        text: `${original.name}为眼前之象，${describeHexagram(original)}先看局面本身是否顺手。`
      },
      {
        label: "体用",
        text: `体为${bodyUse.body.name}${bodyUse.body.element}，用为${bodyUse.use.name}${bodyUse.use.element}，${bodyUse.movingSide}，所以断为${relation.label}。`
      },
      {
        label: "动爻",
        text: `${lineStage.phase}之位，${lineStage.meaning}`
      },
      {
        label: "互卦",
        text: `${mutual.name}主事情中段和隐含动因，${describeMutual(mutual)}可用来观察过程里的真实阻力。`
      },
      {
        label: "变卦",
        text: `${changed.name}为变化后的走向，${describeHexagram(changed)}后续要按这个方向调整动作。`
      }
    ]
  };
}

function describeHexagram(hexagram) {
  return `上见${hexagram.upper.name}${hexagram.upper.image}，下见${hexagram.lower.name}${hexagram.lower.image}，有“${hexagram.upper.quality}”遇“${hexagram.lower.quality}”之象，`;
}

function describeMutual(mutual) {
  return `二三四爻成${mutual.first.name}${mutual.first.image}，三四五爻成${mutual.second.name}${mutual.second.image}，不强分上下先后，`;
}

function compareSeasonStrength(bodyStatus, useStatus) {
  const rank = { 旺: 5, 相: 4, 休: 3, 囚: 2, 死: 1, 平: 3 };
  const diff = (rank[bodyStatus] || 3) - (rank[useStatus] || 3);

  if (diff >= 2) {
    return {
      key: "body-stronger",
      label: "体强于用",
      meaning: "体卦气势明显强于用卦，外部变化不易完全压倒主体。"
    };
  }
  if (diff <= -2) {
    return {
      key: "use-stronger",
      label: "用强于体",
      meaning: "用卦气势明显强于体卦，外部变化对主体影响更重。"
    };
  }
  return {
    key: "close",
    label: "体用气势相近",
    meaning: "体用气势相近，仍以生克、动爻和变卦合参。"
  };
}
