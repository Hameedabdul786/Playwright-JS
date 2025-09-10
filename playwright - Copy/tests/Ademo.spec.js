import {test, expect} from "@playwright/test"
import Search from "../pages/search";
import { before, describe } from "node:test";
before(async () => {
    console.log("Before all tests");
});
test("Amazon webpage", async({page})=>{

    test.slow(30000);
    const search = new Search(page);

    // await page.goto("https://www.amazon.com");
    await search.navigateToUrl("https://www.amazon.com");
    await search.verifyTheDashBoardPage()
    await search.SearchTheProduct("wireless Mouse");
    await search.verifyTheSearchInputField("wireless Mouse")
    await search.verifySearchResultpage();
    var name = await search.getTheProductName()
    var cost = await search.getProductPrice();
    await search.clickOnFirstResult();
    await search.verifyTheSpanElementText(name);
    await search.verifyTheSpanElementText(cost);
    await page.waitForTimeout(5000);
    await search.clickOnAddToCartBtn();
    await page.waitForTimeout(5000);
    await search.verifyTheAddedToCartText();
    await page.goBack();
    await search.clickOnAddToCartBtn()
    // search.clickOnGoTOCart();
    // search.clickOnPlusButton();
    // search.verifyTheSpanElementText("Subtotal (2 items):");
    var price = cost.split('$')[1];
    await search.verifyTheSpanElementText("$"+price*2);
    await search.verifyTheProceedToCheckOutText(`Proceed to checkout
                (2 items)`)
        
})

test("Alerts", async ({ page }) => {
  await page.goto('https://demo.automationtesting.in/Alerts.html');

  // Set up the dialog handler BEFORE the click
  page.on('dialog', async dialog => {
    console.log(`Alert message: ${dialog.message()}`);
    await dialog.accept(); // or dialog.dismiss() for cancel
  });

  // Then trigger the alert
  await page.locator('[class="btn btn-danger"]').wa
  itFor({ state: 'visible' });
  await page.locator('[class="btn btn-danger"]').click();
  await page.screenshot({ path: 'alert-screenshot.png' });

  // await page.setInputFiles(await page.locator('[class="btn btn-danger"]'), " ");
  await page.waitForTimeout(5000);
});

test("Iframe", async ({ page }) => {
  test.setTimeout(60000);
  await page.goto('https://demo.automationtesting.in/Frames.html', { timeout: 60000 });

  // Wait for the iframe to be available
  await page.locator('(//a[@data-toggle="tab"])[2]').click();

  const otrfrm = await page.frameLocator('[src="MultipleFrames.html"]')
  const frame = otrfrm.frameLocator('[src="SingleFrame.html"]')
  // await frame.waitFor();

  // Interact with the iframe content
  await frame.locator('[type="text"]').first().fill("Hameed")

  // Verify the content
  // const content = await frame.textContent('#tinymce');
  // expect(content).toContain('Hello, this is a test message!');

  await page.waitForTimeout(5000);
  await page.pause();
});

test("Get links", async ({ page }) => {

  const links = [];
  const ele = '//div[@class="b8lM7"]//a'

  await page.goto("https://www.google.com/")
  await page.pause();

  await page.locator('[class="gLFyf"]').fill("Playwright");
  await page.keyboard.press("Enter");
  await page.pause();
  await page.waitForTimeout(5000);
  const length1 = await page.$$(ele);

  const len = length1.length

  console.log(`Number of links found: ${len}`);
  for (let i = 0; i < len; i++) { 
    const link = await page.locator(ele).nth(i).getAttribute('href');

    console.log(`Link ${i+1}: ${link}`);
    links.push(link);
  }

  console.table(links);



});

test.only("console log", async ({ page }) => {

  

  await page.goto("https://demoqa.com/alerts")

  await page.on("console", msg => console.log(msg.text()));
  page.on('console', msg => {
    for (let i = 0; i < msg.args().length; ++i)
      console.log(`${i}: ${msg.args()[i]}`);
  });

  page.on("pageerror", err => {
    console.log(err.message); 
  });

  await page.pause();
})