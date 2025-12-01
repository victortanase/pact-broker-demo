const axios = require("axios").default;

async function getHello(baseUrl) {
  const res = await axios.get(`${baseUrl}/hello`, {
    headers: {
      // in real life you’d add real auth; here it’s just a header
      Authorization: "Bearer dummy-token",
      Accept: "application/json",
    },
  });
  return res.data;
}

module.exports = { getHello };
