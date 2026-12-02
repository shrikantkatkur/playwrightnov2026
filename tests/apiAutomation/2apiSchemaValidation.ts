
/*
I validate the response schema to ensure that the API response structure, 
data types and mandatory fields are as expected. I can use a JSON schema 
validator such as Ajv, which allows me to validate the API response against
 a defined schema.
*/

import Ajv from 'ajv';
import { test, expect } from '@playwright/test';

test('Validate API response schema', async ({ request }) => {

  const response = await request.get(
    'https://api.example.com/users/1'
  );

  expect(response.status()).toBe(200);

  const body = await response.json();

  const schema = {
    type: 'object',
    properties: {
      id: { type: 'number' },
      name: { type: 'string' },
      email: { type: 'string' }
    },
    required: ['id', 'name', 'email']
  };

  const ajv = new Ajv();

  const validate = ajv.compile(schema);

  const isValid = validate(body);

  expect(isValid).toBeTruthy();
});