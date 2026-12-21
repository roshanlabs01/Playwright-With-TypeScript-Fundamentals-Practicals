import { test, expect } from '@playwright/test'

test('default Locator', async ({ page }) => {
    await page.goto("https://sdetqa.vercel.app/pw-locators-demo-app")

    // 1) getByRole() - Find by semantic role and accessible name
    /* Role locators include buttons, checkboxes, headings, links, lists, tables, 
     and many more and follow W3C specifications for ARIA role.
     Prefer for interactive elements like buttons, checkboxes, links, lists, headings, tables, etc.
    */


    const projectLink = page.getByRole('link', { name: "Projects" })
    await expect(projectLink).toBeVisible();

    const createAccbutton = page.getByRole('button', { name: "Create Account" })
    await expect(createAccbutton).toBeVisible();
    await createAccbutton.click();

    const subscribeToNewsletter = page.getByRole('checkbox', { name: 'Subscribe to newsletter' });
    await expect(subscribeToNewsletter).toBeVisible();
    await subscribeToNewsletter.click()

    const freeplanRadio = page.getByRole('radio', { name: ' Free Plan' });
    await expect(freeplanRadio).toBeVisible();
    await freeplanRadio.click()
    //Windows: Shift + Alt + F = code formatting

    //-------------------------------------------------------------------------------------------------------------------------------------------------------------------
    // 2) getByText() - Match visible text content on the page
    // Use this locator to find non-interactive elements like div, span, p, etc. 
    // For interactive elements like button, a, input, etc. use role locators.


    //const WelcomeText= page.getByText('Welcome, John! 👋');

    const WelcomeText = page.getByText('Welcome, John! 👋', { exact: true });

    await expect(WelcomeText).toBeVisible()
    //-------------------------------------------------------------------------------------------------------------------------------------------------------------------

    // 3) getByLabel() - Locate a form field using its label text
    // When to use: Ideal for form fields with visible labels.

    const firstName = page.getByLabel('First Name');
    await expect(firstName).toBeVisible();
    await page.waitForTimeout(4000);
    await firstName.fill("Roshan");

    //-------------------------------------------------------------------------------------------------------------------------------------------------------------------
    // 4) getByPlaceholder() - Locate an input by placeholder text
    // Best for inputs without a label but having a placeholder


    const searchTest = page.getByPlaceholder('Search tests...');
    await searchTest.fill("Playwright")
    await expect(searchTest).toBeVisible();

    //-------------------------------------------------------------------------------------------------------------------------------------------------------------------

    // 5) getByAltText() - Locate an image by its alt attribute text
    //identifies images (and similar elements) based on the alt attribute.
    // Use this locator when your element supports alt text such as img and area elements.


    await expect(page.getByAltText('Red apple fruit')).toBeVisible();

    //-------------------------------------------------------------------------------------------------------------------------------------------------------------------

    // 6) getByTitle() - Locate an element using its title attribute
    // When to use: When your element has a meaningful title attribute.

    const totalRunBox = page.getByTitle('Total test runs');
    await expect(totalRunBox).toBeVisible();
    await expect(totalRunBox).toHaveText("4,821Total Runs");
    await expect(totalRunBox).toContainText('4,821')



    const e2eTest = page.getByTitle('End-to-end test coverage percentage');
    await expect(e2eTest).toBeVisible();


    console.log('='.repeat(70));
    //-------------------------------------------------------------------------------------------------------------------------------------------------------------------
    // 7) getByTestId() - Locate elements using the data-testid attribute
    //Locate an element based on its data-testid attribute (other attributes can be configured)
    // When to use: When text or role-based locators are unstable or not suitable.

    const starter = page.getByTestId('add-to-cart-starter');
    await expect(starter).toBeVisible();
    await starter.click();

})