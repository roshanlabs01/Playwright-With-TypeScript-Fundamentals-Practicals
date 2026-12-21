import { test, expect } from '@playwright/test';
import fs from 'fs';
test('Extract pagination table data to text file', async ({ page }) => {
    // Define the output text file path
    const filePath = "./tests/day5/pagination-table_data.txt";

    // Clear the file if it already exists from a previous run
    if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);  //It will clear the file if it is already there if not no issue
    }
    // Navigate to your target website
    await page.goto('https://datatables.net/examples/basic_init/zero_configuration.html');


    // Define your selectors (Adjust these based on your DOM structure)
    const tableRowsLocator = page.locator('#example tbody tr')//row locator
    const nextButtonLocator = page.getByRole('link', { name: 'Next' });//next button

    /*   if(tableRowsLocator.all.length!==0)
      {
          //put every code from line no 24 onwards complete code if you want to check no rows .......
      } */

    let hasNextPage = true;//flag
    let pageCount = 1; // its by default as of webpage

    while (hasNextPage) { //Navigating to each and every next page
        console.log(`Extracting data from page ${pageCount}...`);

        // 1. Wait for the table rows to be visible on the current page
        await tableRowsLocator.first().waitFor({ state: 'visible' });//It will wait atleast 1st row present in the table

        // 2. Get all row elements available on the current page
        const rows = await tableRowsLocator.all();
        let pageDataString = `--- Page ${pageCount} ---\n`;
        // 3. Loop through each row and extract text from its cell elements (td)

        for (const row of rows) { //it is used to capture all data from each page
            const cells = await row.locator('td').allTextContents()
            if (cells.length > 0) {
                // console.log(cells)
                // Join cell values with a comma or tab delimiter
                pageDataString += cells.join(', ') + '\n';
                console.log(pageDataString)

            }
        }
        // 4. Append extracted page data to the text file immediately
        fs.appendFileSync(filePath, pageDataString);

        // 5. Check if the "Next" button exists and is clickable
        if (await nextButtonLocator.isVisible() && await nextButtonLocator.isEnabled()) {

            // 5. Click next and wait for the network/DOM to stabilize or the page state to change
            await nextButtonLocator.click();
            pageCount++;
            await page.waitForTimeout(1000);
        } else {
            hasNextPage = false;
            console.log('Reached the last page. Extraction complete.');

        }
    }

})