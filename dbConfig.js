require("dotenv").config();
const oracledb = require("oracledb");

oracledb.initOracleClient?.();

module.exports = {
  getConnection: async () => {
    try {
      return await oracledb.getConnection({
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        connectString: process.env.DB_CONNECT_STRING,
      });
    } catch (err) {
      console.error("Erro ao conectar ao Oracle:", err);
      throw err;
    }
  },
};
