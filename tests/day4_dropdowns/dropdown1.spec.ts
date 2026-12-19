import { test, expect } from '@playwright/test'
const pageUrl = 'https://sdetqa.vercel.app/autoplay';

test.describe("Handle Dropdowns1", () => {

    test.beforeEach(async ({ page }) => {
        await page.goto(pageUrl)
        await expect(page.getByText('AutoPlay')).toBeVisible();
    })

    test('Single Select Dropdown', async ({ page }) => {
        const countrySelect = page.locator('#country');
        //Dropdown is visible
        await expect(countrySelect).toBeVisible();

        //Default selection should be India
        //await expect(countrySelect.locator('option:checked')).toHaveText('India');
        await expect(countrySelect).toHaveValue('india');

        // 3 ways to select option from dropdowns
        //1) by using label--------------- Mostly preffered
        //2) by using attribute(if it is available in the dom)
        //3) by using Index

        //1) By using Visible text/label---- Mostly preffered
        //select Option()--> selects option from the dropdown

        await countrySelect.selectOption({ label: 'USA' });
        await countrySelect.selectOption('USA');//this is also a label
        await expect(countrySelect).toHaveValue('usa');

        //2) by using attribute(if it is available in the dom)
        //select by option value 
        await countrySelect.selectOption({ value: 'uk' });
        await expect(countrySelect).toHaveValue('uk');


        //3) by using Index - index start with 0

        await countrySelect.selectOption({ index: 3 });
        await expect(countrySelect).toHaveValue('germany');

        //Select by combination of 'value' and 'label'
        await countrySelect.selectOption({ value: 'france', label: 'France' })
        await expect(countrySelect).toHaveValue('france');

        //Validate dropdown option count
        //Approach 1
        const options = countrySelect.locator('option'); //Locator chaining
        await expect(options).toHaveCount(5);

        // Approach 2
        const option_multiple = page.locator('#country option')//directly capturing all the options using css
        await expect(option_multiple).toHaveCount(5);


        //Approach 3
        const drpcount = await page.locator('#country option').count()//use this if we donot know count
        console.log('Total Count:', drpcount)
        expect(drpcount).toBe(5)


        //Validate option  contains Germany

        const optionTexts = await options.allTextContents() //Capture text from all the options

        expect(optionTexts).toContain('Germany')//here we cannot use toHavevalue or text bcause it gives group of elemets

        // Printing/extracting options from the drop down
        console.log('Options in the dropdown:');
        for (const option of optionTexts) {
            console.log(option)
        }
    })

    test("MultiSelect Dropdowns", async ({ page }) => {
        const colorSelect = page.locator('#colors');
        await expect(colorSelect).toBeVisible();

        // The initial selected value should include blue as the first selected option
        await expect(colorSelect).toHaveValue('blue');

        // 1)Select multiple options by labels----------------mostly preffered
        await colorSelect.selectOption([{ label: 'Red' }, { label: 'Green' }, { label: 'Yellow' }]);

        // 2) Select multiple options by values
        // await colorSelect.selectOption([{ value: 'red' }, { value: 'green' }, { value: 'yellow' }]);

        // 3) Select multiple options by index
        //await colorSelect.selectOption([{ index: 0 }, { index: 2 }, { index: 3 }]);
        //await expect(colorSelect).toHaveValues(['red', 'green', 'yellow']);

    })

    test('Sorted dropdown should already be in alphabetical order', async ({ page }) => {

       const dropdownOption = page.locator('#sorted option')//fruit sorted dropdown

        //const dropdownOption = page.locator('#colors option');  // Colors - not sorted
        const optionText = await dropdownOption.allTextContents();
        console.log("options in the dropdown:", optionText) //options in the dropdown: [ 'Apple', 'Banana', 'Mango', 'Orange' ]



        // Store the original list of option texts

        const originalList = optionText; //It just creates a reference to the same array.If one changes → the other also changes

        //const sortedList = optionsText.sort(); //This is wrong because it sorts the original array and hence both originalList and sortedList will be same (sorted) 

        const sortedList = [...optionText].sort();//(spread operator) → creates a new copy of the array


        console.log("Original list:", originalList);
        console.log("Sorted list:", sortedList);

        expect(originalList).toEqual(sortedList);


    })
})