const { test, expect } = require('@playwright/test');


test.only('Abort request by playwright', async ({ page }) => {

    const username = page.locator('#username');
    const password = page.locator('#password');
    const signInBtn = page.locator('#signInBtn');
    const cardTitles = page.locator('.card-body a');

  //  page.route('**/**.css', route => {
   //     route.abort();
   // }); 

 page.route('**/**.{jpg,png,jpeg}', route => {
        route.abort();
    });


    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    console.log('Page title is:', await page.title());
    await username.fill('rahulshettyacademy');
    await password.fill('Learning@830$3mK2');
    await signInBtn.click();
    await page.waitForURL('**/shop');
    console.log('Page title after login:' + await page.title());
    const allProductTexts = await cardTitles.allTextContents();
    console.log('All product texts:', allProductTexts);

});
