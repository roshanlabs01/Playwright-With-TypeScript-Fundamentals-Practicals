import { test, expect } from '@playwright/test';

test("auto waiting", async ({ page }) => {

  // test.setTimeout(20000) //Test level timeout

  test.slow()  // 90 secs //test level timeout default is 30 sec but when we use it multiply by 3

  await page.goto('https://demowebshop.tricentis.com/');

  //Assertions :

  // Auto wait works 
  await expect(page).toHaveURL("https://demowebshop.tricentis.com/", { timeout: 10000 })
  await expect(page.locator('text=Welcome to our store')).toBeVisible({ timeout: 10000 })

  //Actions
  await page.locator('#small-searchterms').fill("Laptop");

  // Disables non-essential actionability checks
  // will not check that the target element actually receives click events.
  await page.locator('.button-1.search-box-button').click({ force: true })


  //Note : By default timeout for assertions and Action is 5 sec
})