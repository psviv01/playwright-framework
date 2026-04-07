const { test, expect } = require('@playwright/test');

test('GET Products API - Full Validation with Logs', async ({ request }) => {

    const res = await request.get('https://reqres.in/api/collections?project_id=9104', {
        headers: {
          'Accept': 'application/json',
          'x-api-key': 'reqres_1def0a49daf54e9d8eb809b633140bd7'
        }
      });

  // 🔧 Helper for logging
  function validate(condition, message) {
    if (condition) {
      console.log(`✅ PASS: ${message}`);
    } else {
      console.log(`❌ FAIL: ${message}`);
    }
    expect(condition).toBeTruthy(); // still fail test if false
  }

  // ✅ 1. STATUS CODE
  validate(res.status() === 200, `Status Code is 200 (Actual: ${res.status()})`);

  // ✅ 2. RESPONSE OK
  validate(res.ok(), 'Response is OK');

  const body = await res.json();
  console.log("📦 Full Response:", JSON.stringify(body, null, 2));

  // ✅ 3. STRUCTURE
  validate(body.hasOwnProperty('data'), 'Response has "data" field');

  // ✅ 4. ARRAY VALIDATION
  validate(Array.isArray(body.data), '"data" is an array');

  // ✅ 5. NOT EMPTY
  validate(body.data.length > 0, '"data" array is not empty');

  const product = body.data[0];

  // ✅ 6. FIELD VALIDATION
  const fields = [
    'id', 'project_id', 'user_id', 'name',
    'slug', 'schema', 'visibility',
    'created_at', 'updated_at'
  ];

  fields.forEach(field => {
    validate(product.hasOwnProperty(field), `Field "${field}" exists`);
  });

  // ✅ 7. TYPE VALIDATION
  validate(typeof product.id === 'string', 'id is string');
  validate(typeof product.project_id === 'number', 'project_id is number');
  validate(typeof product.user_id === 'number', 'user_id is number');
  validate(typeof product.name === 'string', 'name is string');

  // ✅ 8. VALUE VALIDATION
  validate(product.project_id === 9104, 'project_id is 9104');
  validate(product.name === 'Products', 'name is Products');

  // ✅ 9. SCHEMA VALIDATION
  validate(product.schema.hasOwnProperty('name'), 'schema.name exists');
  validate(product.schema.hasOwnProperty('price'), 'schema.price exists');
  validate(product.schema.hasOwnProperty('category'), 'schema.category exists');
  validate(product.schema.hasOwnProperty('in_stock'), 'schema.in_stock exists');

  // ✅ 10. DATE VALIDATION
  validate(!isNaN(new Date(product.created_at)), 'created_at is valid date');
  validate(!isNaN(new Date(product.updated_at)), 'updated_at is valid date');

});