const dbConfig = {
  uri: `mongodb://${process.env.APP_DB_URI || "127.0.0.1"}:27017/${
    process.env.APP_NAME
  }`,
};

module.exports.dbConfig = dbConfig;
