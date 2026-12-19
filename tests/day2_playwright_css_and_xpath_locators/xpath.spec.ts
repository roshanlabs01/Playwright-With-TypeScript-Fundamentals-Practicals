import { test, expect } from '@playwright/test'

test("Xpath Demo............", async ({ page }) => {

    await page.goto("https://demowebshop.tricentis.com/");

    //Verify Logo
    const logo = page.locator("//img[@alt='Tricentis Demo Web Shop']");
    await expect(logo).toBeVisible();


    // 3.Xpath with contains()
    let products = page.locator("//h2//a[contains(@href,'computer')]")
    const productsCount = await products.count();
    console.log("Number of Products:", productsCount);
    expect(productsCount).toBeGreaterThan(0);


    console.log(await products.nth(1).textContent());
    console.log(await products.allTextContents());
    //await products.click()

    await products.nth(1).click();
    //await page.waitForTimeout(4000);

    // 4. XPath with starts-with()
     let buildingProducts=page.locator("//h2//a[starts-with(@href,'/build')]")
     const count=await buildingProducts.count()
     // expect(count).toBeGreaterThan(0)
      //expect(count).toBe(3)  // if you know exact count

      // 5. XPath with text()

      let registerLink=page.locator("//a[text()='Register']")
      await expect(registerLink).toBeVisible()

    // 6. XPath with last()

    //const wishList=page.locator("//div[@class='column my-account']//li").last()
    //const wishList=page.locator("//div[@class='column my-account']//li[last()]")
    const wishListText=await page.locator("//div[@class='column my-account']//li[last()]").textContent()
    expect(wishListText).toBe('Wishlist')
 
 // 7. XPath with position()
    const addressesText=await page.locator("//div[@class='column my-account']//li[position()=3]").textContent()
    expect(addressesText).toBe('Addresses')

   const twitterText:string = await page.locator('//div[@class="column follow-us"]//li[position()=2]').innerText();
expect(twitterText).toBe('Twitter'); // Expect the second social media link to be "Twitter"

//8. Xpath with Normalize space
const normaliseSpace = page.locator("//li[normalize-space(.)='My account']")
await expect(normaliseSpace).toBeVisible();

})