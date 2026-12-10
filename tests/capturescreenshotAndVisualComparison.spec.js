const { test, expect } = require('@playwright/test');

test.describe.configure({ mode: 'parallel' });

test('@smoke Screenshot ', async ({ page }) => {
    const cdpSession = await page.context().newCDPSession(page);
    const { windowId } = await cdpSession.send('Browser.getWindowForTarget');
    await cdpSession.send('Browser.setWindowBounds', { windowId, bounds: { windowState: 'maximized' } });
    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');
    await page.keyboard.press('Control+Equal');
    const displayedText = page.locator('#displayed-text');
    await expect(displayedText).toBeVisible();
    await displayedText.scrollIntoViewIfNeeded();
    await displayedText.screenshot({ path: 'tests/Screenshot/element-screenshot.png' });
    const now = new Date();
    const timestamp = `${String(now.getDate()).padStart(2, '0')}${String(now.getMonth() + 1).padStart(2, '0')}${now.getFullYear()}_${String(now.getHours()).padStart(2, '0')}${String(now.getMinutes()).padStart(2, '0')}${String(now.getSeconds()).padStart(2, '0')}`;
    await page.locator('#hide-textbox').click();
    await page.screenshot({ path: `tests/Screenshot/screenshot-${timestamp}.png`, fullPage: true });
    await expect(displayedText).toBeHidden();
});

test('Visual Comparison', async ({ page }) => {
     const cdpSession = await page.context().newCDPSession(page);
    const { windowId } = await cdpSession.send('Browser.getWindowForTarget');
    await cdpSession.send('Browser.setWindowBounds', { windowId, bounds: { windowState: 'maximized' } });
    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');
    await page.keyboard.press('Control+Equal');
    expect(await page.screenshot()).toMatchSnapshot('screencast.png');
});