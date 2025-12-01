const express = require("express");
const app = express();

app.get("/hello", (req, res) => {
  // You could check req.headers.authorization here if needed.
  res.json({ message: "Hello from provider" });
});

const port = process.env.PORT || 3001;

if (require.main === module) {
  app.listen(port, () => console.log(`Provider listening on port ${port}`));
}

module.exports = { app };
