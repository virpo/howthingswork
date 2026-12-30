// Exercise the five playable machines in a real browser. Optional screenshots go under each subject.
import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
import { launch } from "./browser.mjs";

const base = process.argv[2] || "http://localhost:8765/";
const screenshots = process.argv.includes("--screenshots");
const machines = {
  excavator: "dig-and-swing",
  helicopter: "fly-the-helicopter",
  bridge: "build-a-bridge",
  "fire-engine": "pump-and-spray",
  "tower-crane": "lift-with-a-crane"
};
const browser = await launch();
const measure = page => page.evaluate(() => window.__sig);
const wait = (page, condition) => page.waitForFunction(condition, null, { timeout: 15_000 });
const save = async (page, id, name) => {
  if (!screenshots) return;
  const folder = new URL(`../subjects/${id}/screenshots/`, import.meta.url);
  await mkdir(folder, { recursive: true });
  await page.screenshot({ path: new URL(`${name}.jpg`, folder).pathname, type: "jpeg", quality: 87 });
};
const click = (page, id) => page.locator(`button[data-control="${id}"]`).click();
const range = (page, id, value) => page.locator(`input[data-control="${id}"]`).fill(String(value));
const open = async (page, id) => {
  const url = new URL(base);
  url.searchParams.set("check", id);
  url.hash = id;
  await page.goto(url.href);
  await page.locator("#play-machine").click();
  await page.locator(`#book[data-mech="${machines[id]}"] .bk-work-controls`).waitFor();
  await wait(page, () => window.__sig && Object.keys(window.__sig).length > 1);
};
const drag = async (page, stick, x, y, ms) => {
  const box = await page.locator(`[data-stick="${stick}"]`).boundingBox();
  const centerX = box.x + box.width / 2, centerY = box.y + box.height / 2;
  // Start at the exposed centre of the joystick, between the arrow buttons.
  await page.mouse.move(centerX, centerY);
  await page.mouse.down();
  await page.mouse.move(centerX + x, centerY + y, { steps: 4 });
  await page.waitForTimeout(ms);
  await page.mouse.up();
};

const desktop = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const phone = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, colorScheme: "dark", reducedMotion: "reduce" });
const errors = [];
for (const page of [desktop, phone]) {
  page.on("pageerror", error => errors.push(error.message));
  page.on("response", response => {
    if (response.status() >= 400 && response.url().startsWith(base)) errors.push(`${response.status()} ${response.url()}`);
  });
}
try {
  await Promise.all([
    (async () => {
      await open(desktop, "excavator");
      const a = await measure(desktop);
      await drag(desktop, "right", 0, 27, 530);
      const b = await measure(desktop);
      assert(b.boom < a.boom - .18, "right stick raises the boom");
      assert(Math.abs(a.yaw - b.yaw) < .001, "lifting does not swing");
      await desktop.waitForTimeout(300);
      assert(Math.abs((await measure(desktop)).boom - b.boom) < .04, "release stops the cylinder");
      await save(desktop, "excavator", "desktop-raised-boom");
      await click(desktop, "demo");
      await wait(desktop, () => window.__sig.load);
      await wait(desktop, () => window.__sig.trips === 1 && !window.__sig.load);
      (await measure(desktop)).links.forEach((v, i) => assert(Math.abs(v - [43, 55][i]) < .02));
      await save(desktop, "excavator", "desktop-play");
      await click(desktop, "reset");
      await wait(desktop, () => window.__sig.trips === 0);
      await drag(desktop, "right", 0, -27, 820);
      await drag(desktop, "right", -27, 0, 500);
      assert((await measure(desktop)).load, "curling after lowering all the way scoops dirt");
      await drag(desktop, "right", 0, 27, 490);
      await drag(desktop, "left", 27, 0, 1710);
      await drag(desktop, "right", 0, -27, 470);
      await drag(desktop, "right", 27, 0, 640);
      await wait(desktop, () => window.__sig.trips === 1 && !window.__sig.load);

      await open(desktop, "helicopter");
      await range(desktop, "lift", 83);
      await wait(desktop, () => window.__sig.h > 55);
      assert.equal((await measure(desktop)).rotorSpeed, 18);
      await range(desktop, "lift", 53);
      await drag(desktop, "cyclic", 27, 0, 3140);
      const moving = await measure(desktop);
      assert(moving.x > 560 && moving.vx > 80, "cyclic moves the helicopter across the field");
      await range(desktop, "yaw", 78);
      await wait(desktop, () => window.__sig.heading > 3.4);
      await range(desktop, "yaw", 50);
      await save(desktop, "helicopter", "desktop-play");
      await range(desktop, "lift", 19);
      await wait(desktop, () => window.__sig.h === 0 && window.__sig.landed);

      await open(desktop, "bridge");
      await click(desktop, "truck");
      await wait(desktop, () => document.querySelector("#bk-status").textContent.includes("waits"));
      assert.equal((await measure(desktop)).x, 91);
      await click(desktop, "support");
      await wait(desktop, () => window.__sig.build === 0 && window.__sig.support);
      for (let i = 1; i <= 3; i++) {
        await click(desktop, "deck");
        await wait(desktop, () => window.__sig.lift === 0 && window.__sig.deck > window.__sig.stays);
        await click(desktop, "stays");
        await desktop.waitForFunction(count => window.__sig.stays === count, i);
      }
      await click(desktop, "truck");
      await wait(desktop, () => window.__sig.x > 493 && window.__sig.x < 530);
      const bridge = await measure(desktop);
      assert(bridge.reactions[1] > .85);
      assert(Math.abs(bridge.reactions.reduce((a, b) => a + b, 0) - 1) < .001);
      await save(desktop, "bridge", "desktop-play");
      await wait(desktop, () => window.__sig.checked);

      await open(desktop, "fire-engine");
      await click(desktop, "pump");
      await wait(desktop, () => window.__sig.spin > .5);
      assert.equal((await measure(desktop)).water, 1, "closed valve keeps tank full");
      await range(desktop, "aim", 100);
      await click(desktop, "valve");
      await wait(desktop, () => window.__sig.water < .925);
      assert.equal((await measure(desktop)).heat, 1, "a high miss does not cool the wood");
      await range(desktop, "aim", 24);
      await wait(desktop, () => window.__sig.heat < .87 && window.__sig.heat > .5);
      await desktop.waitForTimeout(330);
      await save(desktop, "fire-engine", "desktop-play");
      await wait(desktop, () => window.__sig.heat === 0);
      await click(desktop, "valve");
      await wait(desktop, () => window.__sig.spray === 0);
      await click(desktop, "refill");
      await wait(desktop, () => window.__sig.water === 1);

      await open(desktop, "tower-crane");
      await range(desktop, "lift", 0);
      await wait(desktop, () => window.__sig.tip.y >= 388);
      await click(desktop, "hook");
      await wait(desktop, () => window.__sig.attached);
      await range(desktop, "lift", 100);
      await wait(desktop, () => window.__sig.tip.y < 225);
      await range(desktop, "reach", 71);
      await range(desktop, "turn", 89);
      await wait(desktop, () => window.__sig.tip.x > 724);
      await save(desktop, "tower-crane", "desktop-play");
      await range(desktop, "lift", 39);
      await wait(desktop, () => window.__sig.tip.y >= 298);
      await click(desktop, "hook");
      await wait(desktop, () => window.__sig.placed && !window.__sig.attached);
      for (const [reach, turn] of [[65, 100], [100, 79]]) {
        await click(desktop, "reset");
        await range(desktop, "lift", 0);
        await wait(desktop, () => window.__sig.tip.y >= 388);
        await click(desktop, "hook");
        await wait(desktop, () => window.__sig.attached);
        await range(desktop, "lift", 100);
        await wait(desktop, () => window.__sig.tip.y < 240);
        await range(desktop, "reach", reach);
        await range(desktop, "turn", turn);
        await desktop.waitForFunction(([r, a]) =>
          Math.abs(window.__sig.r - r / 100) < .02 && Math.abs(window.__sig.a - a / 100) < .02, [reach, turn]);
        await range(desktop, "lift", 35);
        await wait(desktop, () => window.__sig.tip.y >= 298);
        await click(desktop, "hook");
        await wait(desktop, () => window.__sig.placed);
      }
    })(),
    (async () => {
      for (const id of Object.keys(machines)) {
        await open(phone, id);
        const box = await phone.locator("#bk-fig").boundingBox();
        assert(box.width >= 340 && box.x >= 0 && box.x + box.width <= 391, `${id} diagram fits the phone`);
        const buttons = await phone.locator(".bk-work-controls button:visible").all();
        for (const button of buttons) {
          const bounds = await button.boundingBox();
          assert(bounds.x >= 0 && bounds.x + bounds.width <= 391, `${id} control fits the phone`);
        }
        if (id === "excavator") {
          await phone.getByRole("button", { name: "Lift boom" }).tap();
          await wait(phone, () => window.__sig.boom < -.50);
        } else if (id === "helicopter") {
          await range(phone, "lift", 84);
          await wait(phone, () => window.__sig.h > 20);
        } else if (id === "bridge") {
          await phone.getByRole("button", { name: "Build supports" }).tap();
          await wait(phone, () => window.__sig.support && window.__sig.build < .15);
        } else if (id === "fire-engine") {
          await phone.getByRole("button", { name: "Start pump" }).tap();
          await phone.getByRole("button", { name: "Open valve" }).tap();
          await range(phone, "aim", 24);
          await wait(phone, () => window.__sig.spray > .55);
        } else {
          await range(phone, "lift", 0);
          await wait(phone, () => window.__sig.tip.y >= 388);
          await phone.getByRole("button", { name: "Hook / set down" }).tap();
          await wait(phone, () => window.__sig.attached);
        }
        await save(phone, id, "phone-play");
        await phone.getByRole("button", { name: "Close the book" }).tap();
        assert.equal(await phone.evaluate(() => location.hash), `#${id}`);
      }
    })()
  ]);
  assert.deepEqual(errors, [], "no runtime errors or missing assets");
  console.log("Five workshop goals completed on desktop. All five controls exercised on a dark-mode, reduced-motion phone.");
} finally {
  await browser.close();
}
