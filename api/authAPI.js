const { request } = require('@playwright/test');

async function getToken() {
  const api = await request.newContext();

  const res = await api.post('https://reqres.in/api/login', {
    data: {
      email: "eve.holt@reqres.in",
      password: "cityslicka"
    }
  });

  return (await res.json()).token;
}

module.exports = { getToken };