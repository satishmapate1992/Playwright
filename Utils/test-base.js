const base = require('@playwright/test');

exports.testDataForOrder = [
    {
        username: "satishteli2000@gmail.com",
        password: "Satish@1992",
        productName: "ZARA COAT 3"
    },
    {
        username: "satishteli2001@gmail.com",
        password: "Satish@1992",
        productName: "ZARA COAT 4"
    },
];

exports.customtest = base.test;