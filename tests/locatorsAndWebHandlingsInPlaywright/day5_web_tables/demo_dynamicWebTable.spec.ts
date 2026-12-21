import { test, expect } from '@playwright/test';

test.describe('Dynamic Table Validations', () => {

    test.beforeEach('Navigate to the File Upload Page', async ({ page }) => {
        await page.goto('https://sdetqa.vercel.app/autoplay.html');
        await expect(page.getByText('AutoPlay')).toBeVisible();

    })

    test.afterEach('Closing the page', async ({ page }) => {
        await page.close()
   })

    //Verify Chrome CPU load in the table matches the value in the red label
    test('Test Case 1: Chrome CPU Load Validation', async ({ page }) => {

        //Locator-----Array of Locators ie using all()
        const rows = await page.locator('#taskTable tbody tr').all();
        //console.log(rows.length)


        //Basic Validation
        expect(rows.length).toBeGreaterThan(0);

        let cpuLoad = '';
        for (const row of rows) {
            const processName = await row.locator('td').nth(0).innerText()

            if (processName === 'Chrome') {
                cpuLoad = await row.locator('td', { hasText: '%' }).innerText()
                const expectedCpu = await page.locator('strong.chrome-cpu').innerText();//This is redone word with % dynamically changing value
                expect(cpuLoad).toBe(expectedCpu);
                break;

            }
        }
        // Validate Chrome row found
        expect(cpuLoad).not.toBe('');

        // Validate format
        expect(cpuLoad).toContain('%');
        const label = page.locator('strong.chrome-cpu');

        // Validate label visible
        await expect(label).toBeVisible();

        // Final validation
        await expect(label).toContainText(cpuLoad);
    });
    //-----------------------------------------------------------------------------
    test('Test Case 2: Firefox Memory Usage Validation', async ({ page }) => {

        const rows = await page.locator('table#taskTable tbody tr').all();
        expect(rows.length).toBeGreaterThan(0);

        let memoryUsage = '';

        for (let row of rows) {
            const processName = await row.locator('td').nth(0).innerText()

            if (processName === 'Firefox') {
                memoryUsage = await row.locator("td", { hasText: /MB$/ }).innerText()//After Mb there shouldnot be anything $ indicates this

                const expectedMemory = await page.locator('strong.firefox-memory').innerText()

                expect(memoryUsage).toBe(expectedMemory)
                break;
            }
        }
        expect(memoryUsage).not.toBe('');
        expect(memoryUsage).toContain('MB');

        const label = page.locator('strong.firefox-memory');

        await expect(label).toBeVisible();
        await expect(label).toContainText(memoryUsage);

    })

     test('Test Case 3:Chrome Network Speed Validation', async ({ page }) => {

    const rows = await page.locator('table#taskTable tbody tr').all();

    expect(rows.length).toBeGreaterThan(0);

    let networkSpeed = '';

    for (const row of rows) {
      const processName = await row.locator('td').nth(0).innerText();
      if (processName === 'Chrome') {
        networkSpeed = await row.locator("td", { hasText: 'Mbps' }).innerText();
        const expectedNetwork = await page.locator('strong.chrome-network').innerText();
        expect(networkSpeed).toBe(expectedNetwork);
        break;
      }
    }

    expect(networkSpeed).not.toBe('');
    expect(networkSpeed).toContain('Mbps');

    const label = page.locator('strong.chrome-network');

    await expect(label).toBeVisible();
    await expect(label).toContainText(networkSpeed);
  });


  test('Test Case 4: Firefox Disk Usage Validation', async ({ page }) => {
    const rows = await page.locator('table#taskTable tbody tr').all();

    expect(rows.length).toBeGreaterThan(0);

    let diskSpace = '';

    for (const row of rows) {
      const processName = await row.locator('td').nth(0).innerText();
      if (processName === 'Firefox') {
        diskSpace = await row.locator("td", { hasText: 'MB/s' }).innerText();
        const expectedDisk = await page.locator('strong.firefox-disk').innerText();
        expect(diskSpace).toBe(expectedDisk);
        break;
      }
    }
    expect(diskSpace).not.toBe('');
    expect(diskSpace).toContain('MB/s');
    const label = page.locator('strong.firefox-disk');
    await expect(label).toBeVisible();
    await expect(label).toContainText(diskSpace);
  });

})

