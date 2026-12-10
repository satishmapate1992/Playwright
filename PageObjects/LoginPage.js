class LoginPage {

    constructor(page) {
        this.page = page;
        this.username = '#userEmail';
        this.password = '#userPassword';
        this.loginButton = '#login';
    }

    async navigate() {
        await this.page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    }

    async validLogin(username, password) {
        await this.page.locator(this.username).fill(username);
        await this.page.locator(this.password).fill(password);
        await this.page.locator(this.loginButton).click();
        await this.page.waitForURL('**/dashboard/**');
    }
}

module.exports = { LoginPage };