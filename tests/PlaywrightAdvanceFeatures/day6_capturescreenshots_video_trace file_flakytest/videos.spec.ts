/*

2 Approaches to capture videos in Playwright:

  1. Programmatically  via Browser Context
  2. Globally via Playwright Config File 
*/

//-------------------------------------------------------------------------------------------------------------------------
//Note: testInfo() always should be second parameter not the first parameter
import { test, chromium, expect } from '@playwright/test';

test('Record Video for Single Test', async ({},testInfo) => {

 const browser = await chromium.launch();

    const context = await browser.newContext({ //here you have to add script for video description
        recordVideo: {
            dir: 'videos/',//If we donot create this folder automatically it will get created while executing the code
            size: {
                width: 1280,
                height: 720
            }
        }
    });

    const page = await context.newPage();

    await page.goto('https://www.demoblaze.com/index.html');
    await page.getByRole('link', { name: 'Log in' }).click();

    await page.locator('#loginusername').fill('pavanol');
    await page.locator('#loginpassword').fill('test@123'); //password incorrect
    await page.getByRole('button', { name: 'Log in' }).click();

    await expect(page.getByRole('link', { name: 'Log out' })).toBeVisible();
    await expect(page.locator('#nameofuser')).toContainText('Welcome pavanol');

    await context.close();  // This is mandatory line then video file will be saved otherwise video will not be saved

        //Attach the video to html report
    const videoPath = await page.video()?.path()   // Get the saved video path

    await testInfo.attach('Execution Video', {
        path: videoPath,
        contentType: 'video/webm'
    });

     await browser.close();
     
})
// To view report : npx playwright show-report
//----------------------------------------------------------------------------------------------------------------------------------------------------------------------
//Note:
//-----
/* video()? =

video() - Suppose , If the video is not there in this location it will return null 
? -> indicates that the video exist */