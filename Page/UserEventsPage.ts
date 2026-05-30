import { Locator, Page, expect } from '@playwright/test';
import { BaseEventsPage } from "../Page/BaseEventsPage"

export class UserEventsPage extends BaseEventsPage {
  confirmBooking: Locator
  customerName: Locator
  customerEmail: Locator
  customerPhone: Locator
  constructor(page: Page) {
    super(page);
    this.confirmBooking = page.locator("#confirm-booking")
    this.customerName = page.locator("#customerName")
    this.customerEmail = page.locator("#customer-email")
    this.customerPhone = page.locator("#phone")
  }

  async bookFirstEvent(): Promise<void> {
    await this.eventCards.first().locator('[data-testid="book-now-btn"]').click();
    await expect(this.confirmBooking).toBeVisible()
    await this.customerName.fill("pras")
    await this.customerEmail.fill("pras@gmail.com")
    await this.customerPhone.fill("9908089870")
    await this.confirmBooking.click()
  }
  async bookingNavigate(): Promise<void> {
    await this.page.goto("https://eventhub.rahulshettyacademy.com/bookings")
  }
}