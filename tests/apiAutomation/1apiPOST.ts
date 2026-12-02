
/*
In a real automation framework, I don't hardcode the access token. 
I generate it dynamically by calling the authentication endpoint using the 
required credentials, client ID, client secret and grant type, 
depending on the OAuth2 configuration.Once I receive the token, 
I extract the access token from the response and use it in the Authorization 
header of subsequent API requests. I store secrets securely using environment
 variables or a secret-management solution.

*/ 
import { test, expect } from '@playwright/test';

test('OAuth2 token and create user', async ({ request }) => {

  // Generate access token
  const tokenResponse = await request.post(
    'https://api.example.com/oauth/token',
    {
      form: {
        grant_type: 'client_credentials',
        client_id: process.env.CLIENT_ID!,
        client_secret: process.env.CLIENT_SECRET!
      }
    }
  );

  expect(tokenResponse.ok()).toBeTruthy();

  const tokenBody = await tokenResponse.json();

  const accessToken = tokenBody.access_token;

  // Create user using token
  const response = await request.post(
    'https://api.example.com/users',
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json'
      },

      data: {
        name: 'Shrikant',
        email: 'shrikant@example.com'
      }
    }
  );

  expect(response.status()).toBe(201);

  const body = await response.json();

  expect(body.name).toBe('Shrikant');
});