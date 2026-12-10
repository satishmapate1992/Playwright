const { test, expect } = require('@playwright/test');

test('Handle Calendar', async ({ page }) => {

    const date = '14';
    const month = '8';
    const year = '2026';

    await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/offers');
    await page.locator('.react-date-picker__wrapper').click();
    await page.locator('.react-calendar__navigation__label').click();
    await page.locator('.react-calendar__navigation__label').click();
    await page.getByText(year).click();
    await page.locator('.react-calendar__year-view__months__month').nth(parseInt(month) - 1).click();
    await page.getByText(date).click();

    //  const input = page.locator('.react-date-picker__inputGroup input').first();
    // console.log(input);
    const formattedDate = `${year}-${month.padStart(2, '0')}-${date.padStart(2, '0')}`;
    console.log(formattedDate);

    page.getAttribute('.react-date-picker__inputGroup input', 'value').then(value => {
        console.log('Input value:', value);
        expect(value).toBe(formattedDate);
    });
});