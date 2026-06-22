// @ts-nocheck
const { BasePage } = require('./base-page');

class HomePage extends BasePage {
	constructor(page) {
		super(page);
		this.root = page.locator('body');
		this.title = page.locator('h1').first();
	}

	async open() {
		await this.page.goto('/');
	}
}

module.exports = { HomePage };