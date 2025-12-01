const http = require("http");
const { Verifier } = require("@pact-foundation/pact");
const { app } = require("./server");

describe("Pact verification for HelloApi", () => {
  let server;
  const port = process.env.PORT || 3001;

  before((done) => {
    server = http.createServer(app).listen(port, () => done());
  });

  after(() => {
    server.close();
  });

  it("validates the expectations of HelloWebApp from broker", () => {
    const brokerBaseUrl =
      process.env.PACT_BROKER_BASE_URL || "http://localhost:9292";
    const brokerBaseUrl = process.env.PACT_BROKER_BASE_URL;
    const brokerToken   = process.env.PACT_BROKER_TOKEN;
      if (!brokerBaseUrl || !brokerToken) {
          throw new Error("PACT_BROKER_BASE_URL and PACT_BROKER_TOKEN must be set");
        }
    const opts = {
      provider: "HelloApi",
      //providerBaseUrl: `http://localhost:${port}`,
       //pactBrokerUrl: brokerBaseUrl,
      pactBrokerUrl: brokerBaseUrl,
      pactBrokerToken: brokerToken,


      // verify latest versions of all consumers for this provider
      consumerVersionSelectors: [{ latest: true }],

      publishVerificationResult: true,
      providerVersion:
        process.env.PROVIDER_VERSION || "1.0.0-provider-local-demo",

      stateHandlers: {
        "hello endpoint is available": async () => {
          // set up any state you need; here, nothing
          return "OK";
        },
      },
    };

    console.log("Verifying pacts from broker:", brokerBaseUrl);

    return new Verifier(opts).verifyProvider();
  });
});
