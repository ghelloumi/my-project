const express = require("express");
const baseRouter = express.Router();

baseRouter.get(
  process.env.APP_ROUTES_SERVER_HEALTH || "/api/health",
  (req, res) => {
    res.status(200).end("Hello server");
  }
);

module.exports.baseRoutes = baseRouter;
