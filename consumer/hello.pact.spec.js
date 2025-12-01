const path = require("path");
const { Pact } = require("@pact-foundation/pact");
const { expect } = require("chai");
const { getHello } = require("./helloClient");

describe("Consumer Pact for GET /hello", () => {
  const provider = new Pact({
    consumer: "HelloWebApp",
    provider: "HelloApi",
    port: 1234,
    dir: path.resolve(__dirname, "../pacts"),
    log: path.resolve(__dirname, "../logs/pact.log"),
  });

  before(() => provider.setup());
  after(() => provider.finalize());
  afterEach(() => provider.verify());

  it("gets a hello message", async () => {
    await provider.addInteraction({
      state: "hello endpoint is available",
      uponReceiving: "a GET request to /hello",
      withRequest: {
        method: "GET",
        path: "/hello",
        headers: {
          Authorization: "Bearer dummy-token",
          Accept: "application/json",
        },
      },
      willRespondWith: {
        status: 200,
        headers: {
          "Content-Type": "application/json; charset=utf-8",
        },
        body: {
          message: "Hello from provider",
        },
      },
    });

    const result = await getHello(provider.mockService.baseUrl);

    expect(result).to.deep.equal({ message: "Hello from provider" });
  });
});

