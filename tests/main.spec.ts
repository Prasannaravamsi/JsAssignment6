import { test } from "@playwright/test"
import { UserEventsPage } from "../Page/UserEventsPage"
import { AdminEventsPage } from "../Page/AdminEventsPage"
import { LoginPageEventsPage } from "../Page/LoginPageEventsPage"
import { BasePage, EventsPage, LoginPage, BookingsPage } from "../Page/BasePage";

test("Main test", async ({ page }) => {

  const loginpage: LoginPageEventsPage = new LoginPageEventsPage(page)
  await loginpage.navigate()
  await loginpage.login()

  const usereventObj: UserEventsPage = new UserEventsPage(page)
  await usereventObj.navigate()
  const count: number = await usereventObj.getCardCount()
  console.log(count)
  await usereventObj.bookFirstEvent();

  await usereventObj.bookingNavigate()
  const bookingPageWait: BasePage = new BookingsPage(page);
  await bookingPageWait.waitForPageLoad()

  const admineventObj: AdminEventsPage = new AdminEventsPage(page)
  await admineventObj.navigate()
  await admineventObj.CreateEvent()
  await admineventObj.navigate()
  await admineventObj.deleteFirstEvent()
  await admineventObj.navigate()
  const countTwo: number = await admineventObj.getCardCount()
  console.log(countTwo)
  

})