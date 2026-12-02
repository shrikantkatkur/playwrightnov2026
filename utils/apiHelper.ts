import { test as base, request } from '@playwright/test';

export const test = base.extend({

    apiContext: async ({}, use) => {

        // Step 1: Generate Token

        const authRequest = await request.newContext();

        const tokenResponse = await authRequest.post('/oauth/token', {

            form: {

                client_id: process.env.CLIENT_ID,

                client_secret: process.env.CLIENT_SECRET,

                grant_type: 'client_credentials'

            }

        });

        const token =
            (await tokenResponse.json()).access_token;

        // Step 2: Create authenticated request context

        const apiContext = await request.newContext({

            extraHTTPHeaders: {

                Authorization: `Bearer ${token}`

            }

        });

        await use(apiContext);

    }

});