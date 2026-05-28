import {
  DAY_NAMES,
  SOLAR_MAX,
  SOLAR_MIN,
  TRIGRAMS,
  calculateNumberHexagram,
  calculateStrokeHexagram,
  calculateTimeHexagram,
  formatLunarDate,
  formatMeihuaResultText,
  todayInputValue,
  todayTimeValue
} from "./meihua.js";

const { React, ReactDOM } = window;
const { useEffect, useMemo, useState } = React;
const h = React.createElement;

function App() {
  const [mode, setMode] = useState("time");
  const [solarDate, setSolarDate] = useState(todayInputValue());
  const [timeText, setTimeText] = useState(todayTimeValue());
  const [numberDigits, setNumberDigits] = useState("123");
  const [phrase, setPhrase] = useState("梅花问事");
  const [upperStrokes, setUpperStrokes] = useState(21);
  const [lowerStrokes, setLowerStrokes] = useState(34);
  const [copyState, setCopyState] = useState("idle");

  useEffect(() => {
    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;
    if (!gsap || !ScrollTrigger) return undefined;

    gsap.registerPlugin(ScrollTrigger);
    const animations = gsap.utils.toArray(".insight-grid .reveal").map((element, index) =>
      gsap.fromTo(
        element,
        { opacity: 0, y: 28, scale: 0.985 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.75,
          delay: index * 0.035,
          ease: "power3.out",
          scrollTrigger: {
            trigger: element,
            start: "top 86%"
          }
        }
      )
    );

    return () => {
      animations.forEach((animation) => animation.kill());
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  const calculation = useMemo(() => {
    try {
      if (mode === "time") {
        return {
          error: "",
          result: calculateTimeHexagram({ solarDate, timeText })
        };
      }
      if (mode === "number") {
        return {
          error: "",
          result: calculateNumberHexagram({ digits: numberDigits, timeText })
        };
      }
      return {
        error: "",
        result: calculateStrokeHexagram({ upperStrokes, lowerStrokes, phrase, timeText })
      };
    } catch (error) {
      return { error: error.message };
    }
  }, [lowerStrokes, mode, numberDigits, phrase, solarDate, timeText, upperStrokes]);

  const result = calculation.result;
  const resultText = useMemo(() => {
    if (!result) return "";
    return formatMeihuaResultText(result);
  }, [result]);
  const appTone = result ? result.relation.tone : "neutral";

  function switchMode(nextMode) {
    setMode(nextMode);
    setCopyState("idle");
  }

  function resetCopy() {
    setCopyState("idle");
  }

  function setCurrentTime() {
    const now = new Date();
    setSolarDate(todayInputValue(now));
    setTimeText(todayTimeValue(now));
    resetCopy();
  }

  async function copyResult() {
    if (!resultText) return;
    try {
      await writeClipboard(resultText);
      setCopyState("copied");
    } catch {
      setCopyState("failed");
    }
  }

  return h(
    "main",
    { className: `app tone-${appTone}` },
    renderNav(),
    h(
      "section",
      { className: "hero-shell", "aria-labelledby": "app-title" },
      h(
        "div",
        { className: "hero-copy" },
        h("p", { className: "eyebrow" }, "先天数 · 体用生克"),
        h("h1", { id: "app-title" }, "梅花易数计算器"),
        h(
          "p",
          { className: "intro" },
          "取数成卦，直接看本卦、互卦、变卦、动爻、体用和月令卦气。"
        )
      ),
      h(
        "div",
        { className: "workbench" },
        renderInputPanel({
          mode,
          switchMode,
          solarDate,
          setSolarDate,
          timeText,
          setTimeText,
          setCurrentTime,
          numberDigits,
          setNumberDigits,
          phrase,
          setPhrase,
          upperStrokes,
          setUpperStrokes,
          lowerStrokes,
          setLowerStrokes,
          resetCopy
        }),
        renderResultPanel({ calculation, copyState, copyResult })
      )
    ),
    renderInsightSections(result),
    renderFooter()
  );
}

function renderNav() {
  return h(
    "nav",
    { className: "topbar", "aria-label": "主导航" },
    h("a", { className: "brand", href: "#app-title" }, h("span", null, "梅花"), h("strong", null, "易数")),
    h(
      "div",
      { className: "nav-links" },
      h("a", { href: "#method" }, "取数"),
      h("a", { href: "#reading" }, "断卦"),
      h("a", { href: "#copy" }, "复制")
    )
  );
}

function renderInputPanel(props) {
  return h(
    "section",
    { className: "input-panel", id: "method", "aria-label": "起卦输入" },
    h(
      "div",
      { className: "panel-head" },
      h("h2", null, "起卦"),
      h("p", null, "以数入卦")
    ),
    renderModeTabs(props.mode, props.switchMode),
    h(
      "div",
      { className: "fields" },
      props.mode === "time" ? renderTimeFields(props) : null,
      props.mode === "number" ? renderNumberFields(props) : null,
      props.mode === "stroke" ? renderStrokeFields(props) : null
    ),
    renderTrigramMap()
  );
}

function renderModeTabs(mode, switchMode) {
  const tabs = [
    ["time", "时间起卦"],
    ["number", "报数起卦"],
    ["stroke", "笔画起卦"]
  ];

  return h(
    "div",
    { className: "mode-tabs", role: "tablist", "aria-label": "起卦方式" },
    tabs.map(([key, label]) =>
      h(
        "button",
        {
          key,
          className: mode === key ? "active" : "",
          type: "button",
          role: "tab",
          "aria-selected": mode === key,
          onClick: () => switchMode(key)
        },
        label
      )
    )
  );
}

function renderTimeFields({
  solarDate,
  setSolarDate,
  timeText,
  setTimeText,
  setCurrentTime,
  resetCopy
}) {
  return [
    renderField({
      key: "solar-date",
      label: "公历日期",
      helper: `${SOLAR_MIN} 至 ${SOLAR_MAX}`,
      control: h("input", {
        type: "date",
        min: SOLAR_MIN,
        max: SOLAR_MAX,
        value: solarDate,
        onChange: (event) => {
          setSolarDate(event.target.value);
          resetCopy();
        }
      })
    }),
    renderField({
      key: "time-text",
      label: "时间",
      helper: "自动折算子丑寅卯等时辰",
      control: h("input", {
        type: "time",
        value: timeText,
        onChange: (event) => {
          setTimeText(event.target.value);
          resetCopy();
        }
      })
    }),
    h(
      "button",
      { key: "now", className: "secondary-action", type: "button", onClick: setCurrentTime },
      "取当前时间"
    )
  ];
}

function renderNumberFields({ numberDigits, setNumberDigits, timeText, setTimeText, resetCopy }) {
  return [
    renderField({
      key: "number-digits",
      label: "报数",
      helper: "至少两位；偶数平分，奇数头轻脚重",
      control: h("input", {
        type: "text",
        inputMode: "numeric",
        pattern: "[0-9]*",
        value: numberDigits,
        onChange: (event) => {
          setNumberDigits(event.target.value);
          resetCopy();
        }
      })
    }),
    renderField({
      key: "number-time",
      label: "报数时间",
      helper: "时辰数参与动爻",
      control: h("input", {
        type: "time",
        value: timeText,
        onChange: (event) => {
          setTimeText(event.target.value);
          resetCopy();
        }
      })
    })
  ];
}

function renderStrokeFields({
  phrase,
  setPhrase,
  upperStrokes,
  setUpperStrokes,
  lowerStrokes,
  setLowerStrokes,
  timeText,
  setTimeText,
  resetCopy
}) {
  return [
    renderField({
      key: "phrase",
      label: "字句",
      helper: "用于记录所问之字",
      control: h("input", {
        type: "text",
        value: phrase,
        onChange: (event) => {
          setPhrase(event.target.value);
          resetCopy();
        }
      })
    }),
    renderField({
      key: "upper-strokes",
      label: "上半笔画",
      helper: "前半字笔画总数",
      control: h("input", {
        type: "number",
        min: "1",
        step: "1",
        value: upperStrokes,
        onChange: (event) => {
          setUpperStrokes(event.target.value);
          resetCopy();
        }
      })
    }),
    renderField({
      key: "lower-strokes",
      label: "下半笔画",
      helper: "后半字笔画总数",
      control: h("input", {
        type: "number",
        min: "1",
        step: "1",
        value: lowerStrokes,
        onChange: (event) => {
          setLowerStrokes(event.target.value);
          resetCopy();
        }
      })
    }),
    renderField({
      key: "stroke-time",
      label: "起卦时间",
      helper: "时辰数参与动爻",
      control: h("input", {
        type: "time",
        value: timeText,
        onChange: (event) => {
          setTimeText(event.target.value);
          resetCopy();
        }
      })
    })
  ];
}

function renderField({ key, label, helper, control }) {
  return h(
    "label",
    { className: "field", key },
    h("span", null, label),
    control,
    helper ? h("small", null, helper) : null
  );
}

function renderTrigramMap() {
  return h(
    "div",
    { className: "trigram-map", "aria-label": "先天八卦取数" },
    TRIGRAMS.map((trigram) =>
      h(
        "div",
        { className: "trigram-chip", key: trigram.key },
        renderMiniTrigram(trigram),
        h("strong", null, `${trigram.number}.${trigram.name}`),
        h("span", null, `${trigram.image} · ${trigram.element}`)
      )
    )
  );
}

function renderResultPanel({ calculation, copyState, copyResult }) {
  if (calculation.error) {
    return h(
      "section",
      { className: "result-panel error-panel", "aria-live": "polite" },
      h("p", { className: "eyebrow" }, "输入有误"),
      h("h2", null, calculation.error),
      h("p", null, "请调整日期、时间或数字后重新查看。")
    );
  }

  const result = calculation.result;
  return h(
    "section",
    { className: "result-panel", id: "reading", "aria-live": "polite" },
    h(
      "div",
      { className: "result-head" },
      h("p", null, result.method),
      h("h2", null, result.original.name),
      h("span", null, `动${result.movingLineLabel}`)
    ),
    h(
      "div",
      { className: "hexagram-layout" },
      renderLineStack(result.original, result.movingLine),
      h(
        "div",
        { className: "hex-meta" },
        h("p", null, result.source),
        result.lunar ? h("strong", null, formatLunarDate(result.lunar)) : null,
        result.hour ? h("span", null, `${result.hour.name}时 · ${result.hour.range}`) : null,
        result.yearBranch ? h("span", null, `年支 ${result.yearBranch.branch}${result.yearBranch.number}`) : null
      )
    ),
    h(
      "div",
      { className: "result-grid" },
      renderHexTile("上卦", result.upper),
      renderHexTile("下卦", result.lower),
      renderCompactValue("互卦", result.mutual.name, `二三四爻${result.mutual.first.name} · 三四五爻${result.mutual.second.name}`),
      renderCompactValue("变卦", result.changed.name, `第${result.changed.number}卦`)
    ),
    renderInterpretationBlock(result),
    h(
      "div",
      { className: "reading-copy" },
      h("p", null, result.reading.advice),
      h(
        "button",
        { id: "copy", className: "copy-button", type: "button", onClick: copyResult },
        copyState === "copied" ? "已复制" : copyState === "failed" ? "复制失败" : "复制结果"
      )
    )
  );
}

function renderInterpretationBlock(result) {
  return h(
    "section",
    { className: "interpretation-block", "aria-label": "断卦解读" },
    h("span", null, "断卦解读"),
    h("strong", null, result.reading.headline),
    h("p", null, result.reading.summary),
    h(
      "div",
      { className: "interpretation-points" },
      result.reading.points.map((point) =>
        h(
          "article",
          { key: point.label },
          h("b", null, point.label),
          h("p", null, point.text)
        )
      )
    )
  );
}

function renderHexTile(label, trigram) {
  return h(
    "article",
    { className: "hex-tile" },
    h("span", null, label),
    h("strong", null, `${trigram.name}${trigram.image}`),
    h("p", null, `${trigram.element} · ${trigram.quality}`)
  );
}

function renderCompactValue(label, value, meta) {
  return h(
    "article",
    { className: "compact-value" },
    h("span", null, label),
    h("strong", null, value),
    h("p", null, meta)
  );
}

function renderLineStack(hexagram, movingLine) {
  const rows = hexagram.lines.map((line, index) => ({
    line,
    number: index + 1,
    label: DAY_NAMES[index] ? ["初爻", "二爻", "三爻", "四爻", "五爻", "上爻"][index] : ""
  })).reverse();

  return h(
    "div",
    { className: "line-stack", "aria-label": `${hexagram.name}爻象` },
    rows.map((row) =>
      h(
        "div",
        {
          key: row.number,
          className: `line-row ${row.line ? "yang" : "yin"} ${row.number === movingLine ? "moving" : ""}`
        },
        h("i", null),
        h("span", null, row.number === movingLine ? `${row.label}动` : row.label)
      )
    )
  );
}

function renderMiniTrigram(trigram) {
  return h(
    "div",
    { className: "mini-trigram", "aria-hidden": "true" },
    trigram.lines.slice().reverse().map((line, index) =>
      h("i", { key: `${trigram.key}-${index}`, className: line ? "yang" : "yin" })
    )
  );
}

function renderInsightSections(result) {
  if (!result) return null;

  return h(
    "section",
    { className: "insight-shell", "aria-label": "断卦信息" },
    h(
      "div",
      { className: "insight-grid" },
      h(
        "article",
        { className: "insight-card wide reveal" },
        h("span", null, "体用"),
        h("h2", null, `${result.bodyUse.body.name}为体，${result.bodyUse.use.name}为用`),
        h("p", null, `${result.bodyUse.movingSide}，${result.relation.label}。${result.relation.meaning}`),
        h("dl", null,
          h("div", null, h("dt", null, "体卦"), h("dd", null, `${result.bodyUse.body.name}${result.bodyUse.body.element}`)),
          h("div", null, h("dt", null, "用卦"), h("dd", null, `${result.bodyUse.use.name}${result.bodyUse.use.element}`))
        )
      ),
      h(
        "article",
        { className: "insight-card reveal" },
        h("span", null, "卦气"),
        h("h3", null, result.season ? `体${result.season.bodyStatus} · 用${result.season.useStatus}` : "未取月令"),
        h("p", null, result.season ? `农历${result.season.monthName}月属${result.season.seasonName}季${result.season.seasonElement}令。${result.season.comparison.label}，${result.season.comparison.meaning}` : "报数与笔画法可重点看体用，不强取月令。")
      ),
      h(
        "article",
        { className: "insight-card reveal" },
        h("span", null, "动爻"),
        h("h3", null, result.movingLineLabel),
        h("p", null, result.reading.advice)
      ),
      h(
        "article",
        { className: "method-card reveal" },
        h("h3", null, "取数流"),
        renderFormula(result)
      ),
      h(
        "article",
        { className: "method-card reveal" },
        h("h3", null, "卦序"),
        h(
          "div",
          { className: "gua-chain" },
          renderGuaStep("本", result.original),
          renderMutualStep(result.mutual),
          renderGuaStep("变", result.changed)
        )
      )
    )
  );
}

function renderFormula(result) {
  if (result.method === "时间起卦") {
    return h(
      "ol",
      { className: "formula-list" },
      h("li", null, `上卦：年支${result.yearBranch.number} + 月${result.lunar.month} + 日${result.lunar.day} = ${result.upperSeed}，取 ${result.upperNumber}`),
      h("li", null, `下卦：上式 + 时辰${result.hour.index} = ${result.lowerSeed}，取 ${result.lowerNumber}`),
      h("li", null, `动爻：${result.lowerSeed} 除六取 ${result.movingLine}`)
    );
  }
  if (result.method === "报数起卦") {
    return h(
      "ol",
      { className: "formula-list" },
      h("li", null, `报数 ${result.digitGroups.digits} 分为 ${result.digitGroups.upperDigits} / ${result.digitGroups.lowerDigits}`),
      h("li", null, `上卦：前组数字和 ${result.upperSeed} 取 ${result.upperNumber}；下卦：后组数字和 ${result.lowerSeed} 取 ${result.lowerNumber}`),
      h("li", null, `动爻：数字和 ${result.upperSeed + result.lowerSeed} + 时辰${result.hour.index} = ${result.movingSeed}，取 ${result.movingLine}`)
    );
  }
  return h(
    "ol",
    { className: "formula-list" },
    h("li", null, `上半笔画 ${result.upperSeed} 取 ${result.upperNumber}`),
    h("li", null, `下半笔画 ${result.lowerSeed} 取 ${result.lowerNumber}`),
    h("li", null, `动爻：总画 ${result.upperSeed + result.lowerSeed} + 时辰${result.hour.index} = ${result.movingSeed}，取 ${result.movingLine}`)
  );
}

function renderGuaStep(label, hexagram) {
  return h(
    "div",
    { className: "gua-step" },
    h("span", null, label),
    h("strong", null, hexagram.name),
    h("small", null, `第${hexagram.number}卦`)
  );
}

function renderMutualStep(mutual) {
  return h(
    "div",
    { className: "gua-step" },
    h("span", null, "互"),
    h("strong", null, mutual.name),
    h("small", null, `${mutual.first.name}${mutual.first.image} / ${mutual.second.name}${mutual.second.image}`)
  );
}

function renderFooter() {
  return h(
    "footer",
    { className: "footer" },
    h("p", null, "传统术数文化工具，仅供研究与娱乐参考。"),
    h("a", { href: "#app-title" }, "回到起卦")
  );
}

async function writeClipboard(text) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }

  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  const ok = document.execCommand("copy");
  textarea.remove();
  if (!ok) throw new Error("Copy failed");
}

ReactDOM.createRoot(document.getElementById("root")).render(h(App));
