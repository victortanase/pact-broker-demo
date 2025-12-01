const path = require("path");
const pact = require("@pact-foundation/pact-cli");

const brokerBaseUrl = process.env.PACT_BROKER_BASE_URL;
const brokerToken   = process.env.PACT_BROKER_TOKEN;


if (!brokerBaseUrl || !brokerToken) {
  console.error("PACT_BROKER_BASE_URL and PACT_BROKER_TOKEN must be set");
  process.exit(1);
}

const opts = {
  pactFilesOrDirs: [path.resolve(__dirname, "../pacts")],
  pactBroker: brokerBaseUrl,
    pactBroker: brokerBaseUrl,
    pactBrokerToken: brokerToken,
  consumerVersion:
    process.env.GIT_COMMIT || "1.0.0-consumer-local-demo",
};

console.log("Publishing pacts to broker:", brokerBaseUrl);

pact
  .publishPacts(opts)
  .then(() => {
    console.log("✅ Pacts published");
  })
  .catch((err) => {
    console.error("❌ Failed to publish pacts", err);
    process.exit(1);
  });
