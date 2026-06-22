// @ts-nocheck
const { test, expect } = require('../src/fixtures');

test('home page loads', async ({ loginPage, homePage }) => {
	const username = process.env.LOGIN_USERNAME;
	const password = process.env.LOGIN_PASSWORD;

	if (!username || !password) {
		throw new Error('LOGIN_USERNAME and LOGIN_PASSWORD must be set');
	}

	await loginPage.open();
	await loginPage.login(username, password);

});
