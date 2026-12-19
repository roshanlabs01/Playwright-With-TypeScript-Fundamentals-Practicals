import { test, expect } from '@playwright/test';

const pageUrl = 'https://sdetqa.vercel.app/autoplay'
test.describe('Data Entry Form Validation', () => {

    test.beforeEach(async ({ page }) => {

        await page.goto(pageUrl);
    })

    //4. Checkbox (Days) Validation
    test('4. Checkbox (Days) Validation', async ({ page }) => {

        // Select Sunday
        const sundayCheckBox = page.getByLabel('Sun')
        await sundayCheckBox.check();
        sundayCheckBox.setChecked(true)//sundayCheckbox.setChecked(false)  true- check  false - uncheck

        //Select all checkboxes (Mon–Sun)

        const allDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']


        //with Map
        const allCheckboxes = allDays.map((day) => {

            return page.getByLabel(day)
        })

        for (const checkbox of allCheckboxes) {
            await checkbox.check()
            await expect(checkbox).toBeChecked() // assertion
        }
        //Without map(prefer loop)

        for (const day of allDays) {
            const checkbox = page.getByLabel(day)
            await checkbox.check()
            await expect(checkbox).toBeChecked()
        }

        //Uncheck Fri, Sat , Sun and Verify

        const fewDay = ['Fri', 'Sat', 'Sun']

        for (const day of fewDay) {
            const checkbox = page.getByLabel(day)
            await checkbox.uncheck()
            await expect(checkbox).not.toBeChecked()
        }


        //Toggle all checkboxes	Checked → unchecked, unchecked → checked

        for (const day of allDays) {
            const checkbox = page.getByLabel(day)
            if (await checkbox.isChecked()) {
                await checkbox.uncheck()
                await expect(checkbox).not.toBeChecked()
            }
            else {
                await checkbox.check()
                await expect(checkbox).toBeChecked()
            }
        }

        //Select checkboxes using index (1,3,6 → Tue, Thu, Sun)	
        // Only those indexes should be checked
        const indexes = [1, 3, 6]
        for (const i of indexes) {
            await allCheckboxes[i].check()
            await expect(allCheckboxes[i]).toBeChecked()
        }

        //Select checkbox with label "Fri"
        const fridayCheckbox = page.getByLabel('Fri')
        await fridayCheckbox.check()
        await expect(fridayCheckbox).toBeChecked()

    })
    //Submit button Validation
    test('5. Submit button validation', async ({ page }) => {
        const submitButton = page.getByRole('button', { name: 'Submit' }).first() //Capture first Submit button

        //Visibilty
        await expect(submitButton).toBeVisible();

        //Click on Submit Button
        await submitButton.click()

        //enabled-->clickable
        await expect(submitButton).toBeEnabled()
    });


    //Additonal test (field level functional Validations)
    //Leave all fields empty and click Submit

    test('Empty form submission should show validation message', async ({ page }) => {
        const nameField = page.getByLabel('Full name');
        const emailField = page.getByLabel('Email');
        const phoneField = page.getByLabel('Phone');
        const addressField = page.getByLabel('Address');
        const submitButton = page.getByRole('button', { name: 'Submit' }).first();
        const errorMessage = page.locator('#formErrors');


        await nameField.fill('');
        await emailField.fill('');
        await phoneField.fill('');
        await addressField.fill('');

          await submitButton.click();

       await expect(errorMessage).toBeVisible();
       await expect(errorMessage).toContainText("Please fix the following:")
    })

    //Enter invalid email format	--> Error should be shown

test('Invalid email format should show an error',async({page})=>
{
    const emailField= page.getByLabel('Email')

    const submitButton= page.getByRole('button',{name:'Submit'}).first();
    const errorMessage = page.locator('#formErrors')

    await emailField.fill('xyz.com')
    await submitButton.click();

    await expect(errorMessage).toBeVisible();
    await expect(errorMessage).toContainText('Please enter a valid email address.');
})
//Enter more than 15 chars in name	Input should be restricted

test('Full name input should restrict more than 15 characters', async ({ page }) => {
    const nameField = page.getByLabel('Full name');
    await nameField.fill('ABCD12345678907XYZ');
    await expect(nameField).toHaveValue('ABCD12345678907');
    await expect(nameField).toHaveValue(/.{15}/)
  });

  //Enter alphabets in phone field
  test('Phone input should restrict alphabet characters', async ({ page }) => {
    const phoneField = page.getByLabel('Phone');
    await phoneField.fill('123ABC456def789');
    await expect(phoneField).toHaveValue(/^[^A-Za-z]*$/); //maching with 123456789
  });



})