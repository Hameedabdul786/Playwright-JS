import { expect } from "playwright/test";
class Search{

    spantext =(text, index)=> `(//span[contains(text(),"${text}")])[${index}]`

    constructor(page){
        this.page = page;
        this.spantext =(text, index)=> this.page.locator(`(//span[contains(text(),"${text}")])[${index}]`); 
    }

    async navigateToUrl(url){
       await this.page.goto(url);
    }

    async verifyTheDashBoardPage(){
        expect(await this.page.locator('[id="nav-belt"]')).toBeVisible();
    }

    async SearchTheProduct(val){

        await this.page.locator('//div[@class="nav-search-field "]//input').type(val);
        await this.page.keyboard.press('Enter');
    }

    async verifyTheSearchInputField(val){
       var text =  await this.page.locator('//div[@class="nav-search-field "]//input').inputValue();
       expect(text).toBe(val)
    }

    async verifySearchResultpage(){
        expect(await this.page.locator("//h2[text()='Results']")).toBeVisible();
    }

    async clickOnFirstResult(){
        await this.page.locator('(//h2[contains(@aria-label,"Sponsored Ad")])[1]').click();
    }

    async clickOnAddToCartBtn(){
        await this.page.locator('[id="add-to-cart-button"]').click();
    }


    async verifyTheAddedToCartText(){
        await this.page.waitForLoadState('load');
        await expect( this.page.locator("//h1[contains(text(),'Added to cart')]")).toBeVisible();
    }

    async verifyTheSpanElementText(text, index=1){
        // if(await this.page.locator(this.spantext(text, index)).count>0){
        //     expect(1).toBe(1);
        // }
        // else {
        //     expect(1).toBe(2);
        // }
        await this.page.waitForLoadState('load');

        // await this.page.waitForSelector(this.spantext(text, index))
        expect(this.spantext(text, index)).toBeVisible();
    }

    async getTheProductName(){
        return await this.page.locator('(//h2[contains(@aria-label,"Sponsored Ad")])[1]//span').textContent();
    }

    async getProductPrice(){
        return await this.page.locator('(//span[@class="a-offscreen"])[1]',{timeout:5000}).textContent();
    }


    async clickOnGoTOCart(){
        await this.page.locator("//a[contains(text(),'Go to Cart')]").click();
    }

    async clickOnPlusButton(){
        await this.page.locator('[class="a-icon a-icon-small-add"]').click();
    }

    async verifyTheProceedToCheckOutText(text){
        var actualText= await this.page.locator('[data-feature-id="proceed-to-checkout-label"]').textContent();

        const normalizedActual = actualText.replace(/\s+/g, ' ').trim();
        const normalizedExpected = text.replace(/\s+/g, ' ').trim();
        expect(normalizedActual).toContain(normalizedExpected);
    }

}

export default Search;