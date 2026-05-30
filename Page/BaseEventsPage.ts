import { Page, Locator, expect } from '@playwright/test';
import { BasePage, EventsPage, LoginPage, BookingsPage } from "./BasePage";

export class BaseEventsPage {
  protected page: Page;
  protected eventCards: Locator;

  constructor(page: Page) {
    this.page = page;
    this.eventCards = page.locator('[data-testid="event-card"]');
  }

  async navigate(): Promise<void> {
    await this.page.goto('https://eventhub.rahulshettyacademy.com/events');
  }

  async getCardCount(): Promise<number> {
    const eventpageWait: BasePage = new EventsPage(this.page);
    await eventpageWait.waitForPageLoad()
    // await expect(this.eventCards.last()).toBeVisible()
    return await this.eventCards.count();
  }
}