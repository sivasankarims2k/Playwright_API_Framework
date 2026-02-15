import { test, expect } from '../fixtures/auth.fixture.js';
import CreateBookingDetails from '../test-data/CreateBookingdata.json' with { type: 'json' };
import { attachStepScreenshot } from '../fixtures/allureAttachments.js';

test('Delete A Booking', async ({ request, authCookie, page }, testInfo) => {
  const postresponse = await request.post('https://restful-booker.herokuapp.com/booking', {
    data: CreateBookingDetails,
  });
  expect(postresponse.status()).toBe(200);
  const createdBooking = await postresponse.json();
  const bookingId = createdBooking.bookingid;
  await attachStepScreenshot(page, testInfo, 'delete-create-booking', {
    status: postresponse.status(),
    bookingId
  });
  console.log(createdBooking);

  const deleteresponse = await request.delete(`https://restful-booker.herokuapp.com/booking/${bookingId}`, {
    headers: authCookie
  });
  expect(deleteresponse.status()).toBe(201);
  const deleteBody = await deleteresponse.text();
  await attachStepScreenshot(page, testInfo, 'delete-booking', {
    status: deleteresponse.status(),
    bookingId,
    response: deleteBody
  });
  expect(deleteBody).toContain('Created');
  console.log(deleteBody);

const Getresponse = await request.get(`https://restful-booker.herokuapp.com/booking/${bookingId}`, {
    headers: authCookie
  });
  expect(Getresponse.status()).toBe(404);
  const getAfterDeleteBody = await Getresponse.text();
  await attachStepScreenshot(page, testInfo, 'verify-delete-booking', {
    status: Getresponse.status(),
    bookingId,
    response: getAfterDeleteBody
  });
  console.log(getAfterDeleteBody);
});
