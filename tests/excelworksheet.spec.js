const ExcelJS = require('exceljs');
const { test, expect } = require('@playwright/test');

function findCell(worksheet, searchText) {
    let match;

    worksheet.eachRow((row, rowNumber) => {
        row.eachCell((cell, columnNumber) => {
            if (cell.value === searchText) {
                match = { row: rowNumber, column: columnNumber };
            }
        });
    });

    return match;
}

async function updateExcelFile(filePath, searchText, replacement, change) {
    const workbook = new ExcelJS.Workbook();
    await workbook.xlsx.readFile(filePath);

    const worksheet = workbook.getWorksheet('Sheet1');
    if (!worksheet) {
        throw new Error('The downloaded workbook does not contain a "Sheet1" worksheet.');
    }

    const match = findCell(worksheet, searchText);
    if (!match) {
        throw new Error(`Could not find "${searchText}" in the downloaded workbook.`);
    }

    worksheet.getCell(match.row + change.rowChange, match.column + change.colChange).value = replacement;
    await workbook.xlsx.writeFile(filePath);
}

test('upload downloaded Excel file with updated value', async ({ page }, testInfo) => {
    await page.goto('https://rahulshettyacademy.com/upload-download-test/index.html');

    const searchText = 'Mango';
    const replacement = 350;
    const change = { rowChange: 0, colChange: 2 };

    const downloadPromise = page.waitForEvent('download');
    await page.getByRole('button', { name: 'Download' }).click();
    const download = await downloadPromise;
    const downloadedFilePath = testInfo.outputPath(download.suggestedFilename());
    await download.saveAs(downloadedFilePath);

    await updateExcelFile(downloadedFilePath, searchText, replacement, change);
    await page.locator('#fileinput').setInputFiles(downloadedFilePath);

    const desiredRow = page.getByRole('row').filter({ hasText: searchText });
    await expect(desiredRow).toContainText(String(replacement));
});
