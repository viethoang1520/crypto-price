const coins = require("./coins");
const prices = require("./prices");

function routes(app) {
  app.use("/api/coins", coins);
  app.use("/api/prices", prices);
}

module.exports = routes;