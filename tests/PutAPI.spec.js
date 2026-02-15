import { test, expect } from '../fixtures/auth.fixture.js';
import CreateBookingDetails from '../test-data/CreateBookingdata.json' with { type: 'json' };
import UpdateBookingDetails from '../test-data/UpdateBookingdata.json' with { type: 'json' };
import { attachStepScreenshot } from '../fixtures/allureAttachments.js';

test('Update A Booking', async ({ request, authCookie, page }, testInfo) =>
{
    const postresponse = await request.post('https://restful-booker.herokuapp.com/booking', {
        data: CreateBookingDetails,
    });
    expect(postresponse.status()).toBe(200);
    const createdBooking = await postresponse.json();
    const bookingId = createdBooking.bookingid;
    await attachStepScreenshot(page, testInfo, 'put-create-booking', {
      status: postresponse.status(),
      bookingId
    });
    
    console.log(createdBooking);

    const putresponse = await request.put(`https://restful-booker.herokuapp.com/booking/${bookingId}`,{
        headers: authCookie,
        data: UpdateBookingDetails
    });
    expect(putresponse.status()).toBe(200);
    const updatedBooking = await putresponse.json();
    await attachStepScreenshot(page, testInfo, 'put-update-booking', {
      status: putresponse.status(),
      bookingId,
      response: updatedBooking
    });
    console.log(updatedBooking);
    expect(updatedBooking).toMatchObject(UpdateBookingDetails);
})  
