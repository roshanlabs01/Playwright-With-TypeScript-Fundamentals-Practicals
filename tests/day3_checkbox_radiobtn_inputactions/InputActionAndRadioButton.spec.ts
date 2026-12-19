import { test, expect } from '@playwright/test'

const pageUrl = 'https://sdetqa.vercel.app/autoplay'//global variable

test.describe('Data Entry Form Validation', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto(pageUrl);
        // await expect(page.getByText('AutoPlay')).toBeVisible();
    })


    //tests
    //1. Page Load Validation

    test('1. Page Load Validation', async ({ page }) => {

        //1) Open the URL and verify the page loaded(ie, logo is Visible)
        await expect(page).toHaveURL('https://sdetqa.vercel.app/autoplay')
        await expect(page.getByText('AutoPlay')).toBeVisible();
    })

    //2. Input Fields Validation

    test('2. Input Feild Validation', async ({ page }) => {

    
        const fullName = page.getByLabel('Full name');
        const email = page.getByLabel("Email")
        const phone = page.getByLabel("Phone")
        const address = page.getByLabel("Address")


        // Full name field should be visible and enabled
        await expect(fullName).toBeVisible()
        await expect(fullName).toBeEnabled()

        // Verify maxlength attribute
        await expect(fullName).toHaveAttribute('maxlength', '15')


        // Enter and verify full name value
        await fullName.fill("Roshan")
        await expect(fullName).toHaveValue("Roshan")

        // Email field should be visible and accept a value
        await expect(email).toBeVisible();
        await email.fill('roshanpce112@gmail.com')
        await expect(email).toHaveValue('roshanpce112@gmail.com')


        // Phone field should be visible and accept a value
        await expect(phone).toBeVisible();
        await phone.fill('+91-7276376856')
        await expect(phone).toHaveValue('+91-7276376856')


        // Address field should be visible and accept multi-line text
        await expect(address).toBeVisible();
        await address.fill('123 Lane  \n New Delhi,India');
        await expect(address).toHaveValue('123 Lane  \n New Delhi,India');

    })

    // 3. Radio Button (Gender) Validation

    test('3. Radio Button (Gender) Validation', async ({ page }) => {
        const maleRadio = page.locator('#male')
        const femaleRadio = page.locator('#female')
         await maleRadio.check();
        //Validation
        await expect(maleRadio).toBeVisible();
        await expect(femaleRadio).toBeVisible();
        await expect(maleRadio).toBeChecked();
        await expect(femaleRadio).not.toBeChecked();
    })
});