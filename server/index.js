const express = require("express");
const dotenv = require("dotenv");
const path = require("path");
const { createWriteStream } = require("fs");
const morgan = require("morgan");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const mongoose = require("mongoose");

const { currentWorkingDir } = require("./constants");
const { dbConfig } = require("./db/db.config");
const { baseRoutes } = require("./routes/base.router");
const {
  translationsRouter,
} = require("./controllers/translations/translations.controller");

const app = express();

dotenv.config();

// cors config
app.use(cors());

// morgan logger
const accessLogStream = createWriteStream(
  path.join(currentWorkingDir, "logs/access.log"),
  {
    flags: "a",
  }
);
app.use(morgan("combined", { stream: accessLogStream }));

// express config
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// database config
mongoose.connect(
  dbConfig.uri,
  {
    useNewUrlParser: true,
  },
  (error, db) => {
    if (error) {
      console.error(error);
    } else {
      console.log("Connected successfully");
    }
  }
);

// Routes
app.use("/", baseRoutes);

// controllers
const apiTranslationsBase = process.env.APP_ROUTES_TRANSLATIONS_APP;
app.use(apiTranslationsBase, translationsRouter);

const port = process.env.APP_PORT || 3000;
app.listen(port, () => {
  console.log(`Server is running at port ${port}`);
});
