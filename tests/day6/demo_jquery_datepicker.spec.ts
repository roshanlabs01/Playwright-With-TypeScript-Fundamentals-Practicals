import { test, expect, Page } from '@playwright/test';

//5.
async function selectDate(page: Page, targetYear: string, targetMonth: string, targetDay: string, isFuture?: boolean) {//? is optional//specify type as well if we donot specify the type then function cannot understand what is this page function

  while (true) {
    const currentMonth = await page.locator('.ui-datepicker-month').innerText();
    const currentYear = await page.locator('.ui-datepicker-year').innerText();

    if (currentMonth === targetMonth && currentYear === targetYear) {
      break;
    }

    if (isFuture) {
      await page.locator('.ui-datepicker-next').click() //Next button
    }
    else {
      await page.locator('.ui-datepicker-prev').click() //Previous button
    }
  }

  //6.Select the date
  const dates= await page.locator('.ui-datepicker-calendar td a').all()
//Way-1
  
  for(const date of dates){
    const dayText=await date.innerText()

    if(dayText===targetDay){
      await date.click()
      break
    }
  }

//single statement (alternative)(Way-2)
//await page.locator('.ui-datepicker-calendar td a',{hasText:targetDay}).first().click() //first() is used to select 1st date only to avoid from duplicate dates

}

test('Demo jQuery datepicker', async ({ page }) => {

  await page.goto('https://sdetqa.vercel.app/autoplay.html');

  const dateInput = page.locator('#datepicker1')
  await expect(dateInput).toBeVisible()

  //Approach 1: Directly set the date   using fill()
  //await dateInput.fill("08/15/2026") //mm/dd/yyyy foramt

  //Approach2: select date through calender

  //1.clicking on date picker
  await dateInput.click()

  //2.Target date (past/future)
  const targetYear = '2027';
  const targetMonth = 'December';
  const targetDay = '15';

  // Select the date from the calendar
  //calling re-usuable function to select date
  
  await selectDate(page, targetYear, targetMonth, targetDay, true) // false = past date, true = future date
  //await selectDate(page, targetYear, targetMonth, targetDay) // for selecting current date, no need to pass flag true/false

  //verify selected date
  await expect(dateInput).toHaveValue("12/15/2027") //mm/dd/yyyy //Assertion

  await page.waitForTimeout(5000)

})


