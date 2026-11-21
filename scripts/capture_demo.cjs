const { chromium } = require("../frontend/node_modules/playwright");
const fs = require("fs");
const path = require("path");

(async()=>{
  const out="/home/psp/projects/hackathon/trace follow the money/CHAKRAVYUHA_FollowTheMoney/video_work";
  fs.mkdirSync(out,{recursive:true});
  const browser=await chromium.launch({headless:true});
  const context=await browser.newContext({
    viewport:{width:1600,height:900},
    deviceScaleFactor:1,
    recordVideo:{dir:out,size:{width:1600,height:900}}
  });
  const page=await context.newPage();
  page.setDefaultTimeout(20000);
  const pause=ms=>page.waitForTimeout(ms);
  const clickNav=async name=>{await page.getByRole("button",{name,exact:true}).first().click();await pause(1800)};
  try {
    await page.goto("http://127.0.0.1:3000",{waitUntil:"domcontentloaded"});
    await page.getByText("MERCHANTS MONITORED",{exact:true}).waitFor({timeout:60000});
    await pause(6500);
    await page.mouse.move(960,440); await pause(1200);

    await clickNav("Merchant Intelligence");
    await page.getByText("Merchant-specific baseline comparison",{exact:true}).waitFor();
    await pause(2500);
    const evidence=page.getByText("Explainable evidence",{exact:true});
    await evidence.scrollIntoViewIfNeeded(); await pause(5000);
    await page.evaluate(()=>window.scrollTo(0,0)); await pause(900);

    await clickNav("Scenario Simulator");
    await page.getByRole("button",{name:"Suspicious shared-device network"}).click();
    await pause(1700);
    await page.getByRole("button",{name:"Run scenario through TRACE"}).click();
    await page.getByText(/Scenario executed/).waitFor({timeout:45000});
    await pause(6500);

    await clickNav("Network Explorer");
    await pause(7000);

    // Open a case from the selected merchant profile to demonstrate the analyst workflow.
    await clickNav("Merchant Intelligence");
    await page.getByRole("button",{name:/Open investigation/}).click();
    await page.getByText("Investigation workbench",{exact:true}).waitFor({timeout:25000});
    await pause(6500);

    await clickNav("Audit & Interventions");
    await pause(6500);

    await clickNav("Model Evaluation");
    await page.getByText("Baseline vs TRACE",{exact:true}).waitFor({timeout:25000});
    await pause(8000);

    await page.evaluate(()=>window.scrollTo(0,0)); await pause(800);
  } catch(e) {
    console.error("CAPTURE_ERROR",e.stack||e);
    await page.screenshot({path:path.join(out,"capture-error.png"),fullPage:true}).catch(()=>{});
    throw e;
  } finally {
    const video=page.video();
    await context.close();
    if(video){
      const src=await video.path();
      const dest=path.join(out,"TRACE_product_demo_raw.webm");
      fs.copyFileSync(src,dest);
      console.log("RAW_VIDEO",dest);
    }
    await browser.close();
  }
})().catch(e=>{console.error(e);process.exit(1)});
