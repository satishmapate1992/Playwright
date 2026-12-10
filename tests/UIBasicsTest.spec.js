const { test, expect } = require('@playwright/test');


test('Browser context playwright test', async ({ browser }) => {

   const context = await browser.newContext();
   const page = await context.newPage();
   await page.goto('https://www.google.com/');

   // get title and print it
   const title = await page.title();
   console.log('Title of the page is:', title);
   await expect(page).toHaveTitle('Google');
   await context.close();
});


test('Page playwright basics Test', async ({ page }) => {

   const username = page.locator('#username');
   const password = page.locator('#password');
   const signInBtn = page.locator('#signInBtn');
   const cardTitles = page.locator('.card-body a');

   await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
   console.log('Page title is:', await page.title());
   await username.fill('rahulshettyacadem');
   await password.fill('Learning@830$3mK2');
   await signInBtn.click();
   const errorText = await page.locator("[style*='block']");
   console.log('Error message:', await errorText.textContent());
   await expect(errorText).toContainText('Incorrect');
   // await page.waitForSelector('.inventory_list');      

   await username.fill('');
   await username.type('rahulshettyacademy');
   await signInBtn.click();
   //await page.waitForLoadState('networkidle');
   await page.waitForURL('**/shop');
   console.log('Page title after login:' + await page.title());
   /* 
    const productText=await cardTitles.first().textContent();
    const productText2=await cardTitles.nth(1).textContent();   
    console.log('Product text:', productText);
    console.log('Product text 2:', productText2);
 */
   const allProductTexts = await cardTitles.allTextContents();
   console.log('All product texts:', allProductTexts);

});

test('UI control', async ({ page }) => {

   await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
   const username = page.locator('#username');
   const password = page.locator('#password');
   await username.fill('rahulshettyacademy');
   await password.fill('Learning@830$3mK2');
   // dropdown handling
   const dropdown = page.locator('select.form-control');
   await dropdown.selectOption('consult');

   console.log('Selected option:', await dropdown.inputValue());

   // radio button handling

   const radioButton = page.locator('.radiotextsty').last();
   radioButton.click();
   await page.locator('#okayBtn').click();

   console.log('Is radio button checked:', await radioButton.isChecked());
   await expect(radioButton).toBeChecked();

   // handle checkboxes
   const checkbox = page.locator('#terms');
   await checkbox.check();
   console.log('Is checkbox checked:', await checkbox.isChecked());
   await expect(checkbox).toBeChecked();

   await page.pause();

   await checkbox.uncheck();
   console.log('Is checkbox checked after unchecking:', await checkbox.isChecked());
   await expect(checkbox).not.toBeChecked();

   await page.pause();

   // check link is blinking or not
   const blinkingLink = page.locator("[href*='documents-request']");
   await expect(blinkingLink).toHaveAttribute('class', /blinkingText/);

   /*
   const colorBefore=await blinkingLink.evaluate((element)=>{
      return window.getComputedStyle(element).color;     
   });
   console.log('Color before:', colorBefore);
   await page.waitForTimeout(1000); // wait for 1 second
   const colorAfter=await blinkingLink.evaluate((element)=>{
      return window.getComputedStyle(element).color;     
   });

   console.log('Color after:', colorAfter);
   expect(colorBefore).not.toBe(colorAfter);

   */
});

// handle child windows and tabs
test.only('Child windows and tabs', async ({ browser }) => {
   const context = await browser.newContext();
   const page = await context.newPage();
   const username = page.locator('#username');
   await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
   const blinkingLink = page.locator("[href*='documents-request']");

   const [newPage] = await Promise.all([
      context.waitForEvent('page'),
      blinkingLink.click(),
   ]
   )

   await newPage.waitForLoadState();
   const text = await newPage.locator(".red").textContent();
   console.log('Text from new page:', text);

   const domain = text.split("@")[1].split(" ")[0];
   console.log('Domain extracted from text:', domain);

   await username.fill(domain);

   console.log('Username field value after filling:', await username.inputValue()); 

   await page.pause();



});
