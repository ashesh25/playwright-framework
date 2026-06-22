// @ts-nocheck
const { BasePage } = require('./base-page');

class LoginPage extends BasePage {
	constructor(page) {
		super(page);
		this.loginLink = page.getByText('Login', { exact: true });
		this.usernameField = page.locator('input[type="email"]');
		this.passwordInput = page.locator('input[type="password"]');
		this.submitButton = page.locator('button[type="submit"]');
	}

	async open() {
		await this.page.goto('/');
	}

	async login(username, password) {
		const resolvedUsername = username ?? process.env.LOGIN_USERNAME;
		const resolvedPassword = password ?? process.env.LOGIN_PASSWORD;

		if (!resolvedUsername || !resolvedPassword) {
			throw new Error('LOGIN_USERNAME and LOGIN_PASSWORD must be set');
		}

		await this.loginLink.click();
		await this.usernameField.fill(resolvedUsername);
		await this.passwordInput.fill(resolvedPassword);
		await this.submitButton.click();
	}
}

module.exports = { LoginPage };