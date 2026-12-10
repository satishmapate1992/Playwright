const { test, expect } = require('@playwright/test');

test('Handle Hidden Elements', async ({ page }) => {
    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');
 /*   await page.goto('https://www.google.com/');
    await page.goBack();
    await page.goForward();
   

    // check element is visible or not
    await expect(page.locator('#displayed-text')).toBeVisible();
    await page.pause();
    await page.locator('#hide-textbox').click();
    await expect(page.locator('#displayed-text')).toBeHidden();
 */ 
    // handle popup alert
    page.on('dialog', dialog => dialog.accept());
    await page.locator('#confirmbtn').click();

    await page.locator('#mousehover').hover();
  //    await page.pause();
});

test('Handle frames', async ({ page }) => {
    
    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');
     const frame = page.frameLocator('#courses-iframe'); 

     frame.locator("li a[href*='lifetime-access']:visible").click();
      const subscriber=await frame.locator(".text h2").textContent();
      console.log(subscriber);
      console.log(subscriber.split(" ")[1].trim());
   
   
   });


