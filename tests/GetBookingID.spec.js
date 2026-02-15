import { test, expect} from '@playwright/test';
import { attachStepScreenshot } from '../fixtures/allureAttachments.js';

test('Get Booking ID', async ({ request, page }, testInfo) =>
{
    const response = await request.get("https://restful-booker.herokuapp.com/booking");
    expect(response.status()).toBe(200);
    const responseBody = await response.json();
    await attachStepScreenshot(page, testInfo, 'get-bookings', {
      status: response.status(),
      totalRecords: Array.isArray(responseBody) ? responseBody.length : 0
    });

    console.log(responseBody);
})
