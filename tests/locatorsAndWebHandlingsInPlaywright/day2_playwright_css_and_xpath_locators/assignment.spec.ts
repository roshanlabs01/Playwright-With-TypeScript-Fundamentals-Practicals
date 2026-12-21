/* 1) Got to Url: https://opensource-demo.orangehrmlive.com/web/index.php/auth/login
2) Enter user name and password ( Admin, admin123)
3) Click on login
4) Check Dashboard is visible after login */


//Shift + Alt + A =multi comment


import { test, expect } from '@playwright/test'


test('Assignement1', async ({ page }) => {

  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')

  const logo = page.getByAltText('company-branding');

  await expect(logo).toBeVisible();

  const userName = page.getByPlaceholder('Username');
  await expect(userName).toBeVisible()
  await userName.fill('Admin')


  const password = page.getByPlaceholder('Password');
  await expect(password).toBeVisible();
  await password.fill('admin123')

  // page.getByRole() for the page heading after login
  await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();



})