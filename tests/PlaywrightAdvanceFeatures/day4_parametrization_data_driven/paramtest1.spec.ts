import { test, expect } from '@playwright/test';
//Use this if you have small set of data 

//testdata
const searchItems: string[] = ['laptop', 'Gift card', 'smartphone', 'Camera'];

//Approach-1 (using for-of loop)
//------------------------------
/* for(const item of searchItems)
{
test(`search test for ${item}`,async ({ page }) => { //here the title should be in backtik operator only in any other it will not work
        await page.goto('https://demowebshop.tricentis.com/');
        await page.locator('#small-searchterms').fill(item);  // fill the text in search box
        await page.locator("input[value='Search']").click();      // click on the button
        await expect.soft(page.locator('h2 a').nth(0)).toContainText(item, { ignoreCase: true });  //  check if results appear
        await page.close()
    });
}
 */

//-------------------------------------------------------------------------------------------------------------------------------------------------------------------------
/* //Approach -2 (using forEach function)
//------------------------------------
searchItems.forEach((item)=>{
    test(`search test for ${item}`,async ({ page }) => {
            await page.goto('https://demowebshop.tricentis.com/');
            await page.locator('#small-searchterms').fill(item);  // fill the text in search box
            await page.locator("input[value='Search']").click();      // click on the button
            await expect.soft(page.locator('h2 a').nth(0)).toContainText(item, { ignoreCase: true });  //  check if results appear
            await page.close()
        });

}) */

//--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
//This is Approach-2 but using describe block
//describe
test.describe("searching items", async () => {
    searchItems.forEach((item) => {
        test(`search test for ${item}`, async ({ page }) => {
            await page.goto('https://demowebshop.tricentis.com/');
            await page.locator('#small-searchterms').fill(item);  // fill teh text in search box
            await page.locator("input[value='Search']").click();      // click on the button
            await expect.soft(page.locator('h2 a').nth(0)).toContainText(item, { ignoreCase: true });  //  check if results appear
            await page.close()
        });

    })


})





