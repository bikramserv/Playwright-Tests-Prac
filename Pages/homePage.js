class HomePage {
    constructor(page) {
        this.page = page;
        this.searchInput = page.locator('input[name="q"]');
        this.locationInput = page.locator('input[placeholder*="Plaats"]');
        this.searchButton = page.locator('button[type="submit"]');
    }

    async searchItem(item, location) {
        await this.searchInput.fill(item);
        await this.locationInput.fill(location);
        await this.page.keyboard.press('Enter');
    }
}

module.exports = { HomePage };
