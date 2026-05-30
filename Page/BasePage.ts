import { Page } from '@playwright/test';

export class BasePage {
    constructor(protected page: Page) { }

    async waitForPageLoad(): Promise<void> {
        await this.page.waitForLoadState('domcontentloaded');
    }
}

export class EventsPage extends BasePage {
    async waitForPageLoad(): Promise<void> {
        await this.page.locator('[data-testid="event-card"]').first().waitFor();
        console.log("Even card visible")
    }
}

export class LoginPage extends BasePage {
    async waitForPageLoad(): Promise<void> {
        await this.page.getByPlaceholder('you@email.com').waitFor();
        console.log("login email place holder visible")
    }
}

export class BookingsPage extends BasePage {
    async waitForPageLoad(): Promise<void> {
        await this.page.locator('#booking-card').last().waitFor();
        console.log("Booking page last element is visible")
    }
}