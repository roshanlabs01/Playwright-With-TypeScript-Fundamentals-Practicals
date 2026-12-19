import { test, expect } from '@playwright/test'

test('Bootstrap Dropdowns.................', async ({ page }) => {
    // 1. Open the browser and navigate to OrangeHRM Demo Application
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')

    await expect(page.getByRole('heading', { name: 'Login' })).toBeVisible();

    // 2. Enter username as Admin
    const username = page.getByPlaceholder('Username')
    await username.fill('Admin')
    await expect(username).toHaveValue('Admin')

    //3.Enter password as admin123
    const password = page.getByPlaceholder('Password')
    await password.fill('admin123')
    expect(password).toHaveValue('admin123')

    // 4. Click on Login button

    const loginButton = page.locator('button[type="submit"]')
    await loginButton.click()
    await expect(page.getByRole('link', { name: 'PIM' })).toBeVisible()

    //5. Click on PIM Menu
    await page.getByRole('link', { name: 'PIM' }).click();


    // 6. Click on Job Title dropdown (hidden/bootstrap dropdown)

    const jobTitleDropdown = page.locator('form i').nth(2)
    await jobTitleDropdown.click()

    //7. check dropdown options are visible
    const option = page.locator("div[role='listbox'] span")
    await expect(option.first()).toBeVisible() //here we have to specify which element to be visible we can use last,first but best practise is first()


    // 8. Count number of options
    const count = await option.count()
    console.log("Number of option in a dropdown:", count)

    //9. Get text of all the options
    const optionText = await option.allTextContents()
    console.log("Dropdown options:", optionText)

    // 10. Iterate through options and print each one

    for (let i = 0; i < count; i++) {
        const options = option.nth(i)
        const optionText = await options.textContent()
        console.log(optionText)

        if (optionText === 'Automaton Tester') {
            options.click()
            break;
        }

    }
     //Note: stop the debugger and then locate
    //Verification selected value in the dropdown

await expect(page.locator('.oxd-select-text-input').nth(2)).toHaveText("Automaton Tester")

await page.close()
})