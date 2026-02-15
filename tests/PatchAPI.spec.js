import { test, expect } from '../fixtures/auth.fixture.js';
import CreateBookingDetails from '../test-data/CreateBookingdata.json' with { type: 'json' };
import { attachStepScreenshot } from '../fixtures/allureAttachments.js';

test('Patch A Booking', async ({ request, authCookie, page }, testInfo) => {
  const postresponse = await request.post('https://restful-booker.herokuapp.com/booking', {
    data: CreateBookingDetails,
  });
  expect(postresponse.status()).toBe(200);
  const createdBooking = await postresponse.json();
  const bookingId = createdBooking.bookingid;
  await attachStepScreenshot(page, testInfo, 'patch-create-booking', {
    status: postresponse.status(),
    bookingId
  });
  console.log(createdBooking);

  const patchPayload = {
    firstname: 'Michael',
    lastname: 'Jordan'
  };

  const patchresponse = await request.patch(`https://restful-booker.herokuapp.com/booking/${bookingId}`, {
    headers: authCookie,
    data: patchPayload
  });
  expect(patchresponse.status()).toBe(200);
  const patchedBooking = await patchresponse.json();
  await attachStepScreenshot(page, testInfo, 'patch-update-booking', {
    status: patchresponse.status(),
    bookingId,
    response: patchedBooking
  });
  expect(patchedBooking).toMatchObject({
    ...CreateBookingDetails,
    ...patchPayload
  });
  console.log(patchedBooking);
});
