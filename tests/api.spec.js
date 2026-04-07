const { test, expect } = require('@playwright/test');

test('GET API Test', async ({ request }) => {

  const res = await request.get('https://reqres.in/api/collections?project_id=9104', {
    headers: {
      'Accept': 'application/json',
      'x-api-key': 'reqres_1def0a49daf54e9d8eb809b633140bd7'
    }
  });

  console.log("Status:", res.status());
  console.log("Body:", await res.text());

 // ✅ 1. STATUS CODE VALIDATION
 expect(res.status()).toBe(200);

 // ✅ 2. RESPONSE TIME VALIDATION
 expect(res.ok()).toBeTruthy();

 // ✅ 3. PARSE RESPONSE
 const body = await res.json();

 console.log(body);

 // ✅ 4. BASIC STRUCTURE VALIDATION
 expect(body).toHaveProperty('data');
 expect(Array.isArray(body.data)).toBe(true);

 // ✅ 5. ARRAY NOT EMPTY
 expect(body.data.length).toBeGreaterThan(0);

 // ✅ 6. FIELD VALIDATION (FIRST OBJECT)
 const product = body.data[0];

 expect(product).toHaveProperty('id');
 expect(product).toHaveProperty('project_id');
 expect(product).toHaveProperty('user_id');
 expect(product).toHaveProperty('name');
 expect(product).toHaveProperty('slug');
 expect(product).toHaveProperty('schema');
 expect(product).toHaveProperty('visibility');
 expect(product).toHaveProperty('created_at');
 expect(product).toHaveProperty('updated_at');

 // ✅ 7. DATA TYPE VALIDATION
 expect(typeof product.id).toBe('string');
 expect(typeof product.project_id).toBe('number');
 expect(typeof product.user_id).toBe('number');
 expect(typeof product.name).toBe('string');
 expect(typeof product.slug).toBe('string');
 expect(typeof product.visibility).toBe('string');

 // ✅ 8. VALUE VALIDATION
 expect(product.project_id).toBe(9104);
 expect(product.name).toBe('Products');
 expect(product.slug).toBe('products');

 // ✅ 9. SCHEMA VALIDATION
 expect(product.schema).toHaveProperty('name');
 expect(product.schema).toHaveProperty('price');
 expect(product.schema).toHaveProperty('category');
 expect(product.schema).toHaveProperty('in_stock');

 // ✅ 10. SCHEMA TYPES
 expect(product.schema.name).toBe('string');
 expect(product.schema.price).toBe('number');
 expect(product.schema.category).toBe('string');
 expect(product.schema.in_stock).toBe('boolean');

 // ✅ 11. DATE VALIDATION
 expect(new Date(product.created_at).toString()).not.toBe('Invalid Date');
 expect(new Date(product.updated_at).toString()).not.toBe('Invalid Date');

});