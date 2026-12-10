class APIUtils {

    loginURL = 'https://rahulshettyacademy.com/api/ecom/auth/login';
    orderURL = 'https://rahulshettyacademy.com/api/ecom/order/create-order';

    constructor(apiContext, payload) {
        this.apiContext = apiContext;
        this.payload = payload;
    }

    async getToken() {
        const LoginResponse = await this.apiContext.post(this.loginURL, {
            data: this.payload
        })

        expect(LoginResponse.ok()).toBeTruthy();
        const loginResponseJson = await (await LoginResponse).json();
        const token = loginResponseJson.token;
        return token;
    }

    async createOrder(orderPayLoad) {

        let response = {};
        response.token = await this.getToken();
        const orderResponse = await this.apiContext.post(this.orderURL, {
            data: orderPayLoad,
            headers: {
                'Authorization': response.token,
                'Content-Type': 'application/json'
            }
        });

        const orderResponseJson = await orderResponse.json();
        response.orderId = orderResponseJson.orders[0];
        return response;
    }
}
module.exports = { APIUtils };