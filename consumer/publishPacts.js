const path = require("path");
const pact = require("@pact-foundation/pact-cli");

const brokerBaseUrl =
  process.env.PACT_BROKER_BASE_URL || "http://localhost:9292";

const opts = {
  pactFilesOrDirs: [path.resolve(__dirname, "../pacts")],
  pactBroker: brokerBaseUrl,
  // no token, no basic auth here -> local broker is open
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
