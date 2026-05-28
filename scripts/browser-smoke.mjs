import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { setTimeout as delay } from "node:timers/promises";

const CHROME_PATH = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

async function main() {
  const appPort = 4184;
  const debugPort = 9400 + Math.floor(Math.random() * 500);
  const appUrl = `http://localhost:${appPort}`;
  const userDataDir = await mkdtemp(join(tmpdir(), "myc-chrome-"));
  const server = spawn("python3", ["-m", "http.server", String(appPort)], {
    cwd: new URL("../", import.meta.url),
    stdio: "ignore"
  });
  const chrome = spawn(
    CHROME_PATH,
    [
      "--headless=new",
      "--disable-gpu",
      "--no-first-run",
      "--no-default-browser-check",
      `--remote-debugging-port=${debugPort}`,
      `--user-data-dir=${userDataDir}`,
      "about:blank"
    ],
    { stdio: "ignore" }
  );
  const chromeExit = new Promise((resolve) => chrome.once("exit", resolve));

  try {
    await waitForHttp(appUrl);
    const target = await createTarget(debugPort, appUrl);
    const client = await CdpClient.connect(target.webSocketDebuggerUrl);

    await client.send("Runtime.enable");
    await client.send("Page.enable");
    await client.send("Page.navigate", { url: appUrl });
    await waitForRendered(client);

    const summary = await evaluate(client, smokeExpression(), true);

    assert.equal(summary.hasTitle, true);
    assert.equal(summary.timeOriginal, "山风蛊");
    assert.equal(summary.hasLunar, true);
    assert.equal(summary.hasTimeRelation, true);
    assert.equal(summary.hasReading, true);
    assert.equal(summary.numberOriginal, "天风姤");
    assert.equal(summary.numberChanged, true);
    assert.equal(summary.strokeOriginal, "地风升");
    assert.equal(summary.copyText, "已复制");

    await client.send("Emulation.setDeviceMetricsOverride", {
      width: 390,
      height: 900,
      deviceScaleFactor: 1,
      mobile: true
    });
    await delay(150);
    const mobileMetrics = await evaluate(
      client,
      "({ innerWidth, scrollWidth: document.documentElement.scrollWidth })",
      false
    );
    assert.ok(
      mobileMetrics.scrollWidth <= mobileMetrics.innerWidth,
      `Mobile layout overflow: ${JSON.stringify(mobileMetrics)}`
    );

    client.close();
    console.log("Browser smoke passed.");
  } finally {
    server.kill();
    chrome.kill();
    await Promise.race([chromeExit, delay(1000)]);
    await removeWithRetry(userDataDir);
  }
}

async function waitForHttp(url) {
  for (let attempt = 0; attempt < 60; attempt += 1) {
    try {
      const response = await fetch(url);
      if (response.ok) return;
    } catch {
      await delay(100);
    }
  }
  throw new Error(`Server did not start at ${url}`);
}

async function createTarget(debugPort, url) {
  const versionUrl = `http://127.0.0.1:${debugPort}/json/version`;
  for (let attempt = 0; attempt < 60; attempt += 1) {
    try {
      await fetch(versionUrl);
      break;
    } catch {
      await delay(100);
    }
  }

  const response = await fetch(`http://127.0.0.1:${debugPort}/json/new?${encodeURIComponent(url)}`, {
    method: "PUT"
  });
  if (!response.ok) {
    throw new Error(`Cannot create Chrome target: ${response.status}`);
  }
  return response.json();
}

async function removeWithRetry(path) {
  for (let attempt = 0; attempt < 5; attempt += 1) {
    try {
      await rm(path, { force: true, recursive: true });
      return;
    } catch (error) {
      if (attempt === 4) throw error;
      await delay(200);
    }
  }
}

async function waitForRendered(client) {
  for (let attempt = 0; attempt < 120; attempt += 1) {
    const text = await evaluate(client, "document.body.innerText", false);
    if (text.includes("梅花易数计算器") && text.includes("复制结果")) return;
    await delay(100);
  }
  throw new Error("App did not render in time.");
}

async function evaluate(client, expression, awaitPromise) {
  const result = await client.send("Runtime.evaluate", {
    expression,
    awaitPromise,
    returnByValue: true
  });

  if (result.exceptionDetails) {
    throw new Error(result.exceptionDetails.text);
  }
  return result.result.value;
}

function smokeExpression() {
  return `(${async function smoke() {
    const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
    const text = () => document.body.innerText;
    const clickByText = (selector, label) => {
      const element = [...document.querySelectorAll(selector)].find((item) => item.textContent.includes(label));
      element.click();
      return element;
    };
    const change = (element, value) => {
      const prototype = element.type === "number" ? HTMLInputElement.prototype : HTMLInputElement.prototype;
      Object.getOwnPropertyDescriptor(prototype, "value").set.call(element, value);
      element.dispatchEvent(new Event("input", { bubbles: true }));
      element.dispatchEvent(new Event("change", { bubbles: true }));
    };

    change(document.querySelector('input[type="date"]'), "2024-02-10");
    change(document.querySelector('input[type="time"]'), "09:30");
    await wait(140);
    const timeOriginal = document.querySelector(".result-head h2").textContent;
    const hasLunar = text().includes("2024年正月初一");
    const hasTimeRelation = text().includes("用克体");
    const hasReading = text().includes("断卦解读") && text().includes("本卦") && text().includes("变卦");

    clickByText(".mode-tabs button", "报数起卦");
    await wait(80);
    change(document.querySelector('input[inputmode="numeric"]'), "123");
    change(document.querySelector('input[type="time"]'), "15:30");
    await wait(140);
    const numberOriginal = document.querySelector(".result-head h2").textContent;
    const numberChanged = text().includes("天水讼") && text().includes("动三爻");

    clickByText(".mode-tabs button", "笔画起卦");
    await wait(80);
    const strokeInputs = [...document.querySelectorAll('input[type="number"]')];
    change(strokeInputs[0], "8");
    change(strokeInputs[1], "5");
    await wait(140);
    const strokeOriginal = document.querySelector(".result-head h2").textContent;

    Object.defineProperty(navigator, "clipboard", {
      value: { writeText: async () => undefined },
      configurable: true
    });
    document.querySelector(".copy-button").click();
    await wait(100);
    const copyText = document.querySelector(".copy-button").textContent;

    return {
      hasTitle: text().includes("梅花易数计算器"),
      timeOriginal,
      hasLunar,
      hasTimeRelation,
      hasReading,
      numberOriginal,
      numberChanged,
      strokeOriginal,
      copyText
    };
  }.toString()})()`;
}

class CdpClient {
  static async connect(url) {
    const socket = new WebSocket(url);
    const client = new CdpClient(socket);

    await new Promise((resolve, reject) => {
      socket.addEventListener("open", resolve, { once: true });
      socket.addEventListener("error", reject, { once: true });
    });

    return client;
  }

  constructor(socket) {
    this.socket = socket;
    this.id = 0;
    this.pending = new Map();

    socket.addEventListener("message", (event) => {
      const payload = JSON.parse(event.data);
      if (!payload.id) return;

      const pending = this.pending.get(payload.id);
      if (!pending) return;

      this.pending.delete(payload.id);
      if (payload.error) {
        pending.reject(new Error(payload.error.message));
      } else {
        pending.resolve(payload.result);
      }
    });
  }

  send(method, params = {}) {
    const id = (this.id += 1);
    this.socket.send(JSON.stringify({ id, method, params }));

    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
    });
  }

  close() {
    this.socket.close();
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
