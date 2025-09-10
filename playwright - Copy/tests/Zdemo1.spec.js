import {test, expect} from "@playwright/test"
import Search from "../pages/search";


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
  await page.locator('[class="btn btn-danger"]').click();

  // await page.setInputFiles(await page.locator('[class="btn btn-danger"]'), " ");
  await page.waitForTimeout(5000);
});
