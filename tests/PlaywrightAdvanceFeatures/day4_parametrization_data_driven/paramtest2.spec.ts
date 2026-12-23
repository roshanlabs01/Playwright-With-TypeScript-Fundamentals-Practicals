import { test, expect } from '@playwright/test';

const loginTestData: string[][] = [
    ["laura.taylor1234@example.com", "test123", "valid"],//email,password,validity
    ["invaliduser@example.com", "test321", "invalid"],
    ["validuser@example.com", "testxyz", "invalid"],
    ["", "", "invalid"],
];


for (const [email, password, validity] of loginTestData) {

    test.describe('Login data driven test', async () => {

        test(`Login test for ${email} and ${password}`, async ({ page }) => {

            await page.goto('https://demowebshop.tricentis.com/login');

            // Fill login form
            await page.locator('#Email').fill(email);
            await page.locator('#Password').fill(password);
            await page.locator('input[value="Log in"]').click();


            //If the data is valid and login is successful then logout link will be visible 
            if (validity.toLowerCase() === 'valid') {
                // Assert logout link is visible - indicates successful login
                const logoutLink = page.locator('a[href="/logout"]');
                await expect(logoutLink).toBeVisible({ timeout: 5000 });
             
            } else {    //If the data is Invalid no login then the error msg will be displayed 
                // Assert error message is visible
                const errorMessage = page.locator('.validation-summary-errors');//this locator is for error message
                await expect(errorMessage).toBeVisible({ timeout: 5000 });

                // Assert user is still on the login page
                await expect(page).toHaveURL('https://demowebshop.tricentis.com/login');
                await page.close()
            }

        })
    })

}

