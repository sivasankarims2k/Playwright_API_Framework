import { test,expect } from '@playwright/test';
import BookingDetails from '../test-data/CreateBookingdata.json' with { type: 'json' };
import { attachStepScreenshot } from '../fixtures/allureAttachments.js';

test('Create A Booking', async ({ request, page }, testInfo) => {
  const response = await request.post('https://restful-booker.herokuapp.com/booking', {
    data: BookingDetails,
  });
  expect(response.status()).toBe(200);
  const responseBody = await response.json();
  await attachStepScreenshot(page, testInfo, 'create-booking', {
    status: response.status(),
    request: BookingDetails,
    response: responseBody
  });

  console.log(responseBody);
  expect(responseBody).toMatchObject({
    bookingid: expect.any(Number),
    booking: BookingDetails
  });

});
