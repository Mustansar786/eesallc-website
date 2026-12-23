import { chromium } from "playwright";
import { mkdirSync } from "node:fs";

const base = "http://127.0.0.1:4173";
const outDir = "/opt/cursor/artifacts";
mkdirSync(outDir, { recursive: true });

const errors = [];
const consoleErrors = [];

function attach(page, label) {
  page.on("pageerror", (err) => errors.push(`${label}: ${err.message}`));
  page.on("console", (msg) => {
    if (msg.type() === "error") consoleErrors.push(`${label}: ${msg.text()}`);
  });
}

async function overflow(page) {
  return page.evaluate(() => {
    const doc = document.documentElement;
    return {
      scrollWidth: doc.scrollWidth,
      clientWidth: doc.clientWidth,
      overflow: doc.scrollWidth > doc.clientWidth + 1,
    };
  });
}

const browser = await chromium.launch({ headless: true });

// Desktop
const desktop = await browser.newPage({ viewport: { width: 1440, height: 900 } });
attach(desktop, "desktop");
await desktop.goto(`${base}/`, { waitUntil: "networkidle" });
await desktop.waitForTimeout(800);
await desktop.screenshot({ path: `${outDir}/desktop_hero.png`, fullPage: false });

const servicesBtn = desktop.getByRole("button", { name: "Services" });
await servicesBtn.click();
await desktop.waitForTimeout(400);
await desktop.screenshot({ path: `${outDir}/desktop_services_megamenu.png`, fullPage: false });
await desktop.keyboard.press("Escape");

await desktop.locator("#service-stack-software").scrollIntoViewIfNeeded();
await desktop.waitForTimeout(500);
await desktop.screenshot({ path: `${outDir}/desktop_stacked_services.png`, fullPage: false });

await desktop.getByText("AI & intelligent automation").scrollIntoViewIfNeeded();
await desktop.waitForTimeout(400);
await desktop.screenshot({ path: `${outDir}/desktop_ai_showcase.png`, fullPage: false });

await desktop.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
await desktop.waitForTimeout(500);
await desktop.screenshot({ path: `${outDir}/desktop_footer.png`, fullPage: false });

const desktopOverflowHome = await overflow(desktop);

await desktop.goto(`${base}/services/ai-automation/`, { waitUntil: "networkidle" });
await desktop.waitForTimeout(400);
await desktop.screenshot({ path: `${outDir}/desktop_ai_automation.png`, fullPage: false });
const desktopOverflowAi = await overflow(desktop);

await desktop.goto(`${base}/contact/`, { waitUntil: "networkidle" });
await desktop.waitForTimeout(400);
await desktop.screenshot({ path: `${outDir}/desktop_contact.png`, fullPage: false });
const desktopOverflowContact = await overflow(desktop);

// Contact form flow
await desktop.getByLabel("Full Name").fill("Amina Rahman");
await desktop.getByLabel("Company Name").fill("Gulf Operations LLC");
await desktop.getByLabel("Email Address").fill("amina@examplecorp.com");
await desktop.getByLabel("Phone Number").fill("+971500000000");
await desktop.getByLabel("Service Required").selectOption("ai-automation");
await desktop.getByLabel("Project Description").fill(
  "We need an AI support assistant grounded in our internal policy documents.",
);
await desktop.getByRole("button", { name: "Prepare enquiry" }).click();
await desktop.waitForTimeout(300);
await desktop.screenshot({ path: `${outDir}/desktop_contact_summary.png`, fullPage: false });
const whatsapp = await desktop.getByRole("link", { name: "Send Enquiry on WhatsApp" }).getAttribute("href");

// Internal link crawl
const routes = [
  "/",
  "/services/",
  "/services/software-development/",
  "/services/ai-automation/",
  "/services/cloud-devops/",
  "/services/ui-ux-product-engineering/",
  "/services/enterprise-solutions/",
  "/services/dedicated-development/",
  "/solutions/",
  "/industries/",
  "/about/",
  "/contact/",
];
const broken = [];
for (const route of routes) {
  const res = await desktop.goto(`${base}${route}`, { waitUntil: "domcontentloaded" });
  if (!res || res.status() >= 400) broken.push(`${route} -> ${res?.status()}`);
}

await desktop.goto(`${base}/`, { waitUntil: "networkidle" });
const hrefs = await desktop.$$eval("a[href]", (as) =>
  [...new Set(as.map((a) => a.getAttribute("href")).filter(Boolean))],
);
for (const href of hrefs) {
  if (!href.startsWith("/") || href.startsWith("//")) continue;
  const path = href.split("#")[0] || "/";
  const res = await desktop.request.get(`${base}${path}`);
  if (res.status() >= 400) broken.push(`${href} -> ${res.status()}`);
}

// Mobile
const mobile = await browser.newPage({ viewport: { width: 390, height: 844 } });
attach(mobile, "mobile");
await mobile.goto(`${base}/`, { waitUntil: "networkidle" });
await mobile.waitForTimeout(600);
await mobile.screenshot({ path: `${outDir}/mobile_hero.png`, fullPage: false });
await mobile.getByRole("button", { name: "Open navigation" }).click();
await mobile.waitForTimeout(300);
await mobile.screenshot({ path: `${outDir}/mobile_menu.png`, fullPage: false });
const mobileOverflow = await overflow(mobile);

await browser.close();

const report = {
  errors,
  consoleErrors,
  broken,
  desktopOverflowHome,
  desktopOverflowAi,
  desktopOverflowContact,
  mobileOverflow,
  whatsappStartsWith: whatsapp?.slice(0, 80),
};
console.log(JSON.stringify(report, null, 2));
if (errors.length || consoleErrors.length || broken.length) process.exitCode = 1;
if (
  desktopOverflowHome.overflow ||
  desktopOverflowAi.overflow ||
  desktopOverflowContact.overflow ||
  mobileOverflow.overflow
) {
  process.exitCode = 1;
}
