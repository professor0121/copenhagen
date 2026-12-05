import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import * as chromeLauncher from "chrome-launcher";
import lighthouse from "lighthouse";

const PORT = Number(process.env.LIGHTHOUSE_PORT || 3410);
const BASE_URL = `http://127.0.0.1:${PORT}`;
const DEFAULT_ROUTES = ["/", "/about", "/services", "/pricing", "/blog", "/contact"];

const args = process.argv.slice(2);
const isDesktop = args.includes("--desktop");
const requestedRoutes = args.filter((arg) => arg.startsWith("/"));
const routes = requestedRoutes.length > 0 ? requestedRoutes : DEFAULT_ROUTES;

async function waitForServer(url, timeoutMs = 20_000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {
      // Server still starting
    }
    await new Promise((resolve) => setTimeout(resolve, 350));
  }
  throw new Error(`Timed out waiting for Next.js server at ${url}`);
}

function formatScore(category) {
  if (!category || typeof category.score !== "number") return "N/A";
  return Math.round(category.score * 100);
}

function formatAuditValue(audit) {
  return audit?.displayValue ?? "N/A";
}

async function main() {
  const nextBin = path.resolve("node_modules/next/dist/bin/next");
  if (!fs.existsSync(nextBin)) {
    throw new Error("Next.js binary not found. Run npm install first.");
  }

  const server = spawn(process.execPath, [nextBin, "start", "-p", String(PORT)], {
    stdio: ["ignore", "pipe", "pipe"],
    env: { ...process.env, NODE_ENV: "production" },
  });

  let serverLogs = "";
  server.stdout.on("data", (chunk) => {
    serverLogs += chunk.toString();
  });
  server.stderr.on("data", (chunk) => {
    serverLogs += chunk.toString();
  });

  let chrome;
  try {
    await waitForServer(BASE_URL);

    chrome = await chromeLauncher.launch({
      chromeFlags: ["--headless=new", "--no-sandbox", "--disable-gpu"],
    });

    const results = [];

    for (const route of routes) {
      const url = `${BASE_URL}${route}`;
      const runnerResult = await lighthouse(url, {
        port: chrome.port,
        output: "json",
        logLevel: "error",
        onlyCategories: [
          "performance",
          "accessibility",
          "best-practices",
          "seo",
        ],
        ...(isDesktop
          ? {
            formFactor: "desktop",
            screenEmulation: {
              mobile: false,
              width: 1350,
              height: 940,
              deviceScaleFactor: 1,
              disabled: false,
            },
            throttling: {
              rttMs: 40,
              throughputKbps: 10240,
              cpuSlowdownMultiplier: 1,
            },
          }
          : {}),
      });

      if (!runnerResult?.lhr) {
        throw new Error(`Lighthouse returned no report for ${url}`);
      }

      const { categories, audits } = runnerResult.lhr;
      const opportunities = Object.values(audits)
        .filter(
          (audit) =>
            audit.score !== null &&
            audit.score < 0.9 &&
            (audit.details?.type === "opportunity" ||
              audit.scoreDisplayMode === "numeric" ||
              audit.scoreDisplayMode === "binary")
        )
        .sort((a, b) => (a.score ?? 1) - (b.score ?? 1))
        .slice(0, 8)
        .map((audit) => ({
          id: audit.id,
          title: audit.title,
          score: Math.round((audit.score ?? 0) * 100),
          displayValue: audit.displayValue ?? "",
          snippets: Array.isArray(audit.details?.items)
            ? audit.details.items
                .slice(0, 3)
                .map((it) => {
                  const nodeInfo = it.node
                    ? `${it.node.snippet || ""} [${it.node.nodeLabel || ""}] ${it.node.explanation || ""}`
                    : "";
                  return (
                    nodeInfo.trim() ||
                    it.explanation ||
                    it.reason ||
                    it.url ||
                    ""
                  );
                })
                .filter(Boolean)
            : [],
        }));

      const lcpNode =
        audits["largest-contentful-paint-element"]?.details?.items?.[0]?.items?.[0]?.node?.snippet ||
        audits["largest-contentful-paint-element"]?.details?.items?.[0]?.node?.snippet ||
        "";
      const bootup = (audits["bootup-time"]?.details?.items ?? [])
        .slice(0, 3)
        .map((b) => `${Math.round(b.total ?? 0)}ms ${b.url}`);

      results.push({
        route,
        performance: formatScore(categories.performance),
        accessibility: formatScore(categories.accessibility),
        bestPractices: formatScore(categories["best-practices"]),
        seo: formatScore(categories.seo),
        fcp: formatAuditValue(audits["first-contentful-paint"]),
        lcp: formatAuditValue(audits["largest-contentful-paint"]),
        tbt: formatAuditValue(audits["total-blocking-time"]),
        cls: formatAuditValue(audits["cumulative-layout-shift"]),
        si: formatAuditValue(audits["speed-index"]),
        opportunities,
        lcpNode,
        bootup,
      });
    }

    console.log(
      `\nLighthouse Audit (${isDesktop ? "Desktop" : "Mobile"}) — ${new Date().toISOString()}`
    );
    console.table(
      results.map((item) => ({
        route: item.route,
        performance: item.performance,
        accessibility: item.accessibility,
        bestPractices: item.bestPractices,
        seo: item.seo,
        fcp: item.fcp,
        lcp: item.lcp,
        tbt: item.tbt,
        cls: item.cls,
        si: item.si,
      }))
    );

    for (const item of results) {
      if (item.lcpNode || item.bootup.length > 0 || item.opportunities.length > 0) {
        console.log(`\nDiagnostics for ${item.route}:`);
        if (item.lcpNode) console.log(`  LCP element: ${item.lcpNode}`);
        if (item.bootup.length > 0) console.log(`  Bootup JS: ${item.bootup.join(" | ")}`);
        for (const opp of item.opportunities) {
          console.log(
            `  - [${opp.score}] ${opp.id}: ${opp.title}${opp.displayValue ? ` (${opp.displayValue})` : ""}`
          );
          for (const snip of opp.snippets) {
            console.log(`      > ${snip}`);
          }
        }
      }
    }
  } catch (err) {
    if (serverLogs) {
      console.error("Next.js server logs:\n", serverLogs);
    }
    throw err;
  } finally {
    if (chrome) {
      await chrome.kill();
    }
    if (!server.killed) {
      server.kill("SIGTERM");
    }
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
