import {test, expect} from '@playwright/test';
import { attachStepScreenshot } from '../fixtures/allureAttachments.js';

test('Login API', async ({ request, page }, testInfo) =>
{

    const response = await request.post("https://restful-booker.herokuapp.com/auth",{
        data:{
            "username": "admin",
            "password": "password123"
            
        }
    })
    expect(response.status()).toBe(200);
    const responseBody = await response.json();
    expect(JSON.stringify(responseBody)).toContain("token");
    const token = responseBody.token;
    await attachStepScreenshot(page, testInfo, 'login-api', {
      status: response.status(),
      hasToken: Boolean(token)
    });

    console.log(token);
})
