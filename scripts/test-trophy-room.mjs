import { spawn } from "child_process";
import http from "http";
import { chromium } from "playwright";

const PORT = 3333;
const BASE_URL = `http://localhost:${PORT}`;

function waitForServer(url, timeoutMs = 20000) {
  const start = Date.now();
  return new Promise((resolve, reject) => {
    const check = () => {
      http
        .get(url, (res) => {
          if (res.statusCode === 200) {
            resolve();
          } else {
            setTimeout(check, 300);
          }
        })
        .on("error", () => {
          if (Date.now() - start > timeoutMs) {
            reject(new Error("Server startup timeout"));
          } else {
            setTimeout(check, 300);
          }
        });
    };
    check();
  });
}

async function runTests() {
  console.log("Starting Next.js server on port", PORT);
  const server = spawn("pnpm", ["run", "start", "-p", String(PORT)], {
    stdio: "inherit",
    detached: true
  });

  try {
    console.log("Waiting for server to become healthy...");
    await waitForServer(BASE_URL);
    console.log("Server is ready at", BASE_URL);

    console.log("Launching headless browser via Playwright...");
    const browser = await chromium.launch({ headless: true });
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });

    console.log("Navigating to home page...");
    await page.goto(BASE_URL, { waitUntil: "domcontentloaded" });

    // 1. Check Section existence
    const trophyRoom = page.locator("#trophy-room");
    await trophyRoom.waitFor({ state: "attached", timeout: 10000 });
    console.log("✓ #trophy-room section is attached to DOM");

    // 2. Check Section Heading
    const heading = trophyRoom.locator("h2", { hasText: "My Trophy Room" });
    await heading.waitFor({ state: "attached" });
    console.log("✓ Section heading 'My Trophy Room' verified");

    // 3. Check 4 Trophies rendered
    const trophyItems = trophyRoom.locator("[role='button'][aria-haspopup='dialog']");
    const count = await trophyItems.count();
    console.log(`✓ Found ${count} interactive trophy items (expected: 4)`);
    if (count !== 4) {
      throw new Error(`Expected 4 trophy items, but found ${count}`);
    }

    // 4. Verify short titles
    const expectedTitles = [
      "TOEIC 815",
      "Academic Scholarship",
      "Outstanding Student",
      "KMS Back2School"
    ];

    for (let i = 0; i < expectedTitles.length; i++) {
      const text = await trophyItems.nth(i).textContent();
      if (!text.includes(expectedTitles[i])) {
        throw new Error(`Item ${i} does not contain expected title: ${expectedTitles[i]}`);
      }
      console.log(`✓ Trophy ${i + 1} verified: ${expectedTitles[i]}`);
    }

    // 5. Test Click to Open Modal (Item 0: TOEIC 815)
    console.log("Testing click interaction on Trophy 1 (TOEIC 815)...");
    await trophyItems.nth(0).click();

    const modal = page.locator("[role='dialog'][aria-modal='true']");
    await modal.waitFor({ state: "visible", timeout: 5000 });
    console.log("✓ Detail modal opened successfully");

    const modalTitle = await modal.locator("#achievement-modal-title").textContent();
    console.log(`✓ Modal title verified: "${modalTitle.trim()}"`);
    if (!modalTitle.includes("TOEIC 815")) {
      throw new Error(`Expected modal title to contain TOEIC 815, got: ${modalTitle}`);
    }

    const modalScore = await modal.textContent();
    if (!modalScore.includes("815 / 990")) {
      throw new Error("Expected modal to display score 815 / 990");
    }
    console.log("✓ TOEIC score 815 / 990 verified in modal");

    // 6. Test ESC key to Close Modal
    console.log("Testing ESC key to close modal...");
    await page.keyboard.press("Escape");
    await modal.waitFor({ state: "detached", timeout: 5000 });
    console.log("✓ Modal closed successfully via Escape key");

    // 7. Test Item 2 (Outstanding Student Scholarship)
    console.log("Testing Trophy 3 (Outstanding Student Scholarship)...");
    await trophyItems.nth(2).click();
    await modal.waitFor({ state: "visible", timeout: 5000 });

    const outstandingTitle = await modal.locator("#achievement-modal-title").textContent();
    console.log(`✓ Modal title verified: "${outstandingTitle.trim()}"`);
    if (!outstandingTitle.includes("Học bổng Sinh viên Xuất sắc Toàn diện")) {
      throw new Error(`Expected modal title for Outstanding Student, got: ${outstandingTitle}`);
    }

    // Close via close button
    const closeBtn = modal.locator("button[aria-label='Close detail modal']");
    await closeBtn.click();
    await modal.waitFor({ state: "detached", timeout: 5000 });
    console.log("✓ Modal closed successfully via Close button");

    // 8. Test Mobile Viewport (2x2 shelf layout)
    console.log("Testing responsive mobile viewport (375x812)...");
    await page.setViewportSize({ width: 375, height: 812 });
    await page.waitForTimeout(500);

    const mobileCount = await trophyItems.count();
    console.log(`✓ Mobile viewport: ${mobileCount} trophies visible`);

    // 9. Check Navbar link
    console.log("Testing Navbar link for My Trophy Room...");
    const menuToggle = page.locator("button[aria-label*='navigation menu']");
    await menuToggle.click();
    await page.waitForTimeout(300);

    const navItem = page.locator("button", { hasText: "My Trophy Room" });
    await navItem.waitFor({ state: "visible", timeout: 5000 });
    const navText = await navItem.textContent();
    console.log(`✓ Navbar item found: "${navText.replace(/\s+/g, " ").trim()}"`);

    await browser.close();
    console.log("\n==========================================");
    console.log("🎉 ALL PLAYWRIGHT TESTS PASSED SUCCESSFULLY!");
    console.log("==========================================\n");
  } finally {
    console.log("Stopping test server...");
    try {
      process.kill(-server.pid);
    } catch {
      server.kill();
    }
  }
}

runTests().catch((err) => {
  console.error("Test failed:", err);
  process.exit(1);
});
