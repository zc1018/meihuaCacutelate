export const SOLAR_MIN = "1900-01-01";
export const SOLAR_MAX = "2049-12-31";

const MIN_DATE_UTC = Date.UTC(1900, 0, 1);
const BASE_DATE_UTC = Date.UTC(1900, 0, 31);
const MAX_DATE_UTC = Date.UTC(2049, 11, 31);

const LUNAR_INFO = [
  0x04bd8, 0x04ae0, 0x0a570, 0x054d5, 0x0d260, 0x0d950, 0x16554, 0x056a0, 0x09ad0, 0x055d2,
  0x04ae0, 0x0a5b6, 0x0a4d0, 0x0d250, 0x1d255, 0x0b540, 0x0d6a0, 0x0ada2, 0x095b0, 0x14977,
  0x04970, 0x0a4b0, 0x0b4b5, 0x06a50, 0x06d40, 0x1ab54, 0x02b60, 0x09570, 0x052f2, 0x04970,
  0x06566, 0x0d4a0, 0x0ea50, 0x06e95, 0x05ad0, 0x02b60, 0x186e3, 0x092e0, 0x1c8d7, 0x0c950,
  0x0d4a0, 0x1d8a6, 0x0b550, 0x056a0, 0x1a5b4, 0x025d0, 0x092d0, 0x0d2b2, 0x0a950, 0x0b557,
  0x06ca0, 0x0b550, 0x15355, 0x04da0, 0x0a5b0, 0x14573, 0x052d0, 0x0a9a8, 0x0e950, 0x06aa0,
  0x0aea6, 0x0ab50, 0x04b60, 0x0aae4, 0x0a570, 0x05260, 0x0f263, 0x0d950, 0x05b57, 0x056a0,
  0x096d0, 0x04dd5, 0x04ad0, 0x0a4d0, 0x0d4d4, 0x0d250, 0x0d558, 0x0b540, 0x0b6a0, 0x195a6,
  0x095b0, 0x049b0, 0x0a974, 0x0a4b0, 0x0b27a, 0x06a50, 0x06d40, 0x0af46, 0x0ab60, 0x09570,
  0x04af5, 0x04970, 0x064b0, 0x074a3, 0x0ea50, 0x06b58, 0x055c0, 0x0ab60, 0x096d5, 0x092e0,
  0x0c960, 0x0d954, 0x0d4a0, 0x0da50, 0x07552, 0x056a0, 0x0abb7, 0x025d0, 0x092d0, 0x0cab5,
  0x0a950, 0x0b4a0, 0x0baa4, 0x0ad50, 0x055d9, 0x04ba0, 0x0a5b0, 0x15176, 0x052b0, 0x0a930,
  0x07954, 0x06aa0, 0x0ad50, 0x05b52, 0x04b60, 0x0a6e6, 0x0a4e0, 0x0d260, 0x0ea65, 0x0d530,
  0x05aa0, 0x076a3, 0x096d0, 0x04bd7, 0x04ad0, 0x0a4d0, 0x1d0b6, 0x0d250, 0x0d520, 0x0dd45,
  0x0b5a0, 0x056d0, 0x055b2, 0x049b0, 0x0a577, 0x0a4b0, 0x0aa50, 0x1b255, 0x06d20, 0x0ada0
];

export const MONTH_NAMES = ["正", "二", "三", "四", "五", "六", "七", "八", "九", "十", "冬", "腊"];

export const DAY_NAMES = [
  "初一", "初二", "初三", "初四", "初五", "初六", "初七", "初八", "初九", "初十",
  "十一", "十二", "十三", "十四", "十五", "十六", "十七", "十八", "十九", "二十",
  "廿一", "廿二", "廿三", "廿四", "廿五", "廿六", "廿七", "廿八", "廿九", "三十"
];

export const HOUR_BRANCHES = [
  { index: 1, name: "子", range: "23:00-00:59" },
  { index: 2, name: "丑", range: "01:00-02:59" },
  { index: 3, name: "寅", range: "03:00-04:59" },
  { index: 4, name: "卯", range: "05:00-06:59" },
  { index: 5, name: "辰", range: "07:00-08:59" },
  { index: 6, name: "巳", range: "09:00-10:59" },
  { index: 7, name: "午", range: "11:00-12:59" },
  { index: 8, name: "未", range: "13:00-14:59" },
  { index: 9, name: "申", range: "15:00-16:59" },
  { index: 10, name: "酉", range: "17:00-18:59" },
  { index: 11, name: "戌", range: "19:00-20:59" },
  { index: 12, name: "亥", range: "21:00-22:59" }
];

export const PALACES = [
  {
    key: "daan",
    name: "大安",
    label: "安定成局",
    element: "木",
    direction: "东",
    tone: "steady",
    meaning: "局面平稳，适合守正、确认边界、稳步推进。事情多有安顿之象，不宜因一时心急打乱节奏。",
    advice: "先稳住基本盘，把承诺、资料、时间表再核一遍；求财求事宜取稳健方案。",
    keywords: ["稳定", "守成", "安顿"]
  },
  {
    key: "liulian",
    name: "留连",
    label: "迟滞未明",
    element: "水",
    direction: "北",
    tone: "slow",
    meaning: "事情有拖延、反复、牵连之象，信息未必齐全，短时间内不容易立刻落定。",
    advice: "放慢半拍，先补证据和沟通记录；不急签、不急断，给关键人一次明确确认。",
    keywords: ["拖延", "等待", "反复"]
  },
  {
    key: "suxi",
    name: "速喜",
    label: "喜讯将至",
    element: "火",
    direction: "南",
    tone: "bright",
    meaning: "动象明显，容易出现消息、回音、机会或顺势的推进。适合主动触达和快速响应。",
    advice: "趁窗口期推进，把电话、邀约、申请、报价及时发出；好消息来时尽快承接。",
    keywords: ["消息", "机会", "行动"]
  },
  {
    key: "chikou",
    name: "赤口",
    label: "口舌相争",
    element: "金",
    direction: "西",
    tone: "sharp",
    meaning: "容易有争执、误会、规则冲突或文书风险。重点在防口舌、防急躁、防硬碰硬。",
    advice: "先降温再表达，重要事项落到文字；涉及合同、投诉、谈判时逐条确认边界。",
    keywords: ["争执", "规则", "谨言"]
  },
  {
    key: "xiaoji",
    name: "小吉",
    label: "小成可待",
    element: "水",
    direction: "合",
    tone: "soft",
    meaning: "事情有和合、渐成、可期待之象。结果未必立刻很大，但方向多半不差。",
    advice: "继续推进，同时保留弹性；适合协商、复联、修补关系，也适合从小处先成交。",
    keywords: ["和合", "小成", "可等"]
  },
  {
    key: "kongwang",
    name: "空亡",
    label: "虚耗落空",
    element: "土",
    direction: "中",
    tone: "muted",
    meaning: "落空、虚耗、无着力点的意味较重。事情可能暂时没有实质结果，或目标本身需要重审。",
    advice: "暂停强推，先查缺口和真实需求；涉及金钱、承诺、远行时尤其要留退路。",
    keywords: ["落空", "止损", "复盘"]
  }
];

export function parseSolarDate(dateText) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateText)) {
    throw new Error("请输入有效的公历日期。");
  }

  const [year, month, day] = dateText.split("-").map(Number);
  const utc = Date.UTC(year, month - 1, day);
  const parsed = new Date(utc);

  if (
    parsed.getUTCFullYear() !== year ||
    parsed.getUTCMonth() !== month - 1 ||
    parsed.getUTCDate() !== day
  ) {
    throw new Error("请输入有效的公历日期。");
  }

  if (utc < MIN_DATE_UTC || utc > MAX_DATE_UTC) {
    throw new Error(`公历换算支持 ${SOLAR_MIN} 至 ${SOLAR_MAX}。`);
  }

  return { year, month, day, utc };
}

export function leapMonth(lunarYear) {
  return LUNAR_INFO[lunarYear - 1900] & 0x0f;
}

export function leapDays(lunarYear) {
  if (!leapMonth(lunarYear)) return 0;
  return (LUNAR_INFO[lunarYear - 1900] & 0x10000) ? 30 : 29;
}

export function lunarMonthDays(lunarYear, lunarMonth) {
  return (LUNAR_INFO[lunarYear - 1900] & (0x10000 >> lunarMonth)) ? 30 : 29;
}

export function lunarYearDays(lunarYear) {
  let total = 348;
  for (let mask = 0x8000; mask > 0x8; mask >>= 1) {
    total += (LUNAR_INFO[lunarYear - 1900] & mask) ? 1 : 0;
  }
  return total + leapDays(lunarYear);
}

export function lunarMonthsOfYear(lunarYear) {
  const leap = leapMonth(lunarYear);
  const months = [];

  for (let month = 1; month <= 12; month += 1) {
    months.push({ month, isLeap: false, days: lunarMonthDays(lunarYear, month) });
    if (month === leap) {
      months.push({ month, isLeap: true, days: leapDays(lunarYear) });
    }
  }

  return months;
}

export function solarToLunar(dateText) {
  const { utc } = parseSolarDate(dateText);
  if (utc < BASE_DATE_UTC) {
    return {
      year: 1899,
      month: 12,
      day: Math.floor((utc - MIN_DATE_UTC) / 86400000) + 1,
      isLeap: false,
      daysInMonth: 30
    };
  }

  let offset = Math.floor((utc - BASE_DATE_UTC) / 86400000);
  let lunarYear = 1900;

  while (lunarYear <= 2049) {
    const yearDays = lunarYearDays(lunarYear);
    if (offset < yearDays) break;
    offset -= yearDays;
    lunarYear += 1;
  }

  for (const monthInfo of lunarMonthsOfYear(lunarYear)) {
    if (offset < monthInfo.days) {
      return {
        year: lunarYear,
        month: monthInfo.month,
        day: offset + 1,
        isLeap: monthInfo.isLeap,
        daysInMonth: monthInfo.days
      };
    }
    offset -= monthInfo.days;
  }

  throw new Error("日期换算失败，请检查输入。");
}

export function getHourBranch(date = new Date()) {
  const hour = date.getHours();
  const index = hour === 23 ? 1 : Math.floor((hour + 1) / 2) + 1;
  return HOUR_BRANCHES.find((item) => item.index === index);
}

export function calculateXiaoLiuRen({ month, day, hourIndex }) {
  const monthNumber = Number(month);
  const dayNumber = Number(day);
  const hourNumber = Number(hourIndex);

  if (!Number.isInteger(monthNumber) || monthNumber < 1 || monthNumber > 12) {
    throw new Error("农历月份应为 1 至 12。");
  }
  if (!Number.isInteger(dayNumber) || dayNumber < 1 || dayNumber > 30) {
    throw new Error("农历日期应为 1 至 30。");
  }
  if (!Number.isInteger(hourNumber) || hourNumber < 1 || hourNumber > 12) {
    throw new Error("请选择有效时辰。");
  }

  const index = (((monthNumber + dayNumber + hourNumber - 3) % 6) + 6) % 6;
  return PALACES[index];
}

export function formatLunarDate(lunar) {
  const monthName = MONTH_NAMES[lunar.month - 1];
  const dayName = DAY_NAMES[lunar.day - 1];
  return `${lunar.year}年${lunar.isLeap ? "闰" : ""}${monthName}月${dayName}`;
}

export function formatManualLunarDate(month, day) {
  return `${MONTH_NAMES[Number(month) - 1]}月${DAY_NAMES[Number(day) - 1]}`;
}

export function formatHourBranch(hourIndex) {
  const branch = HOUR_BRANCHES.find((item) => item.index === Number(hourIndex));
  return branch ? `${branch.name}时 ${branch.range}` : "";
}

export function buildResultText({ source, lunarText, hourText, palace }) {
  return [
    "小六壬起课",
    `来源：${source}`,
    `农历：${lunarText}`,
    `时辰：${hourText}`,
    `结果：${palace.name}（${palace.label}）`,
    `象意：${palace.meaning}`,
    `行动建议：${palace.advice}`
  ].join("\n");
}

export function todayInputValue(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function getLunarInfoSize() {
  return LUNAR_INFO.length;
}

export const MONTH_BRANCHES = [
  { month: 1, branch: "寅" },
  { month: 2, branch: "卯" },
  { month: 3, branch: "辰" },
  { month: 4, branch: "巳" },
  { month: 5, branch: "午" },
  { month: 6, branch: "未" },
  { month: 7, branch: "申" },
  { month: 8, branch: "酉" },
  { month: 9, branch: "戌" },
  { month: 10, branch: "亥" },
  { month: 11, branch: "子" },
  { month: 12, branch: "丑" }
];

export const EARTHLY_BRANCHES = ["子", "丑", "寅", "卯", "辰", "巳", "午", "未", "申", "酉", "戌", "亥"];

export const DIRECTION_INFO = {
  正北: {
    name: "正北",
    branches: ["子"],
    element: "水",
    label: "远方消息",
    meaning: "正北偏流动与信息，常象征跨城、线上关系、因学习工作流动而来的缘分。",
    advice: "多留意北向城市、通勤路线、水边空间，也适合通过长期沟通把关系慢慢坐实。"
  },
  东北: {
    name: "东北",
    branches: ["丑", "寅"],
    element: "土木",
    label: "稳中生发",
    meaning: "东北有沉稳、积累、起步之象，缘分容易从熟人介绍、同学同事、长期圈层里出现。",
    advice: "适合经营稳定社交场景，少追求一见钟情，多看对方是否能一起规划生活。"
  },
  正东: {
    name: "正东",
    branches: ["卯"],
    element: "木",
    label: "生机相逢",
    meaning: "正东主生发和朝气，关系往往来得明亮，容易在成长、学习、审美、兴趣场景中相遇。",
    advice: "把自己放进更有活力的环境，主动参加课程、展览、运动或创作类活动。"
  },
  东南: {
    name: "东南",
    branches: ["辰", "巳"],
    element: "木火",
    label: "热络成缘",
    meaning: "东南偏交流、热度、人气与外部机会，容易有朋友局、合作局、旅行出行带来的缘分。",
    advice: "适合扩大见面密度，关系初期别只线上聊天，尽快安排轻松自然的线下互动。"
  },
  正南: {
    name: "正南",
    branches: ["午"],
    element: "火",
    label: "明朗热情",
    meaning: "正南主显眼、表达和热情，缘分可能来得直接，双方吸引力强，但也容易节奏偏快。",
    advice: "可以主动表达好感，同时给关系一点冷静期，别让热度替代价值观确认。"
  },
  西南: {
    name: "西南",
    branches: ["未", "申"],
    element: "土金",
    label: "现实落地",
    meaning: "西南偏现实、照顾、家庭与承诺，缘分常和生活半径、亲友资源、务实选择有关。",
    advice: "适合认真筛选稳定对象，聊清家庭观、财务观、定居计划，越具体越能看出结果。"
  },
  正西: {
    name: "正西",
    branches: ["酉"],
    element: "金",
    label: "审美吸引",
    meaning: "正西主审美、边界和选择，关系可能从形象吸引、专业欣赏或社交平台中显现。",
    advice: "提升外在呈现和沟通边界，适合高质量约会，不宜在暧昧里拖太久。"
  },
  西北: {
    name: "西北",
    branches: ["戌", "亥"],
    element: "金水",
    label: "贵人与远缘",
    meaning: "西北有成熟、远方、资源与贵人之象，缘分可能来自异地、长辈介绍或更成熟的人群。",
    advice: "别排斥年龄、地域或行业差异，重点看对方责任感和长期合作能力。"
  }
};

const BRANCH_TO_DIRECTION = {
  子: "正北",
  丑: "东北",
  寅: "东北",
  卯: "正东",
  辰: "东南",
  巳: "东南",
  午: "正南",
  未: "西南",
  申: "西南",
  酉: "正西",
  戌: "西北",
  亥: "西北"
};

export function getMonthBranch(month) {
  const monthNumber = Number(month);
  const monthBranch = MONTH_BRANCHES.find((item) => item.month === monthNumber);

  if (!monthBranch) {
    throw new Error("农历月份应为 1 至 12。");
  }

  return monthBranch.branch;
}

export function calculateMarriageDirection({ month, day }) {
  const monthNumber = Number(month);
  const dayNumber = Number(day);

  if (!Number.isInteger(monthNumber) || monthNumber < 1 || monthNumber > 12) {
    throw new Error("农历月份应为 1 至 12。");
  }
  if (!Number.isInteger(dayNumber) || dayNumber < 1 || dayNumber > 30) {
    throw new Error("农历日期应为 1 至 30。");
  }

  const monthBranch = getMonthBranch(monthNumber);
  const startIndex = EARTHLY_BRANCHES.indexOf(monthBranch);
  const branch = EARTHLY_BRANCHES[(startIndex + dayNumber - 1) % EARTHLY_BRANCHES.length];
  const directionKey = BRANCH_TO_DIRECTION[branch];
  const direction = DIRECTION_INFO[directionKey];
  const oppositeBranch = EARTHLY_BRANCHES[(EARTHLY_BRANCHES.indexOf(branch) + 6) % EARTHLY_BRANCHES.length];
  const oppositeDirection = DIRECTION_INFO[BRANCH_TO_DIRECTION[oppositeBranch]];

  return {
    month: monthNumber,
    day: dayNumber,
    monthBranch,
    branch,
    direction,
    oppositeBranch,
    oppositeDirection,
    steps: buildCountingSteps(monthBranch, dayNumber)
  };
}

export function buildCountingSteps(monthBranch, day) {
  const startIndex = EARTHLY_BRANCHES.indexOf(monthBranch);
  const dayNumber = Number(day);
  const steps = [];

  for (let index = 0; index < Math.min(dayNumber, 30); index += 1) {
    steps.push({
      day: index + 1,
      branch: EARTHLY_BRANCHES[(startIndex + index) % EARTHLY_BRANCHES.length]
    });
  }

  return steps;
}

export function formatMarriageResultText({ source, lunarText, result }) {
  return [
    "婚姻方位推算",
    `来源：${source}`,
    `农历：${lunarText}`,
    `月建：${result.monthBranch}`,
    `落支：${result.branch}`,
    `婚姻方位：${result.direction.name}（${result.direction.label}）`,
    `对冲参考：${result.oppositeBranch}，${result.oppositeDirection.name}`,
    `象意：${result.direction.meaning}`,
    `行动建议：${result.direction.advice}`
  ].join("\n");
}
