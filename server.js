const express = require("express");
const oracledb = require("oracledb");
const cors = require("cors");
const path = require("path");

const app = express();
app.use(cors());
app.use(express.json());

// Se você tiver pasta 'public' com HTML/JS/CSS
app.use(express.static(path.join(__dirname, "public")));


// Configuração do Oracle
const dbConfig = {
  user: "root",
  password: "root",
  connectString: "localhost/XE"
};

// CRUD exemplo: listar clientes
app.get("/clientes", async (req, res) => {
  try {
    const conn = await oracledb.getConnection(dbConfig);
    const result = await conn.execute("SELECT * FROM CLIENTES");
    await conn.close();
    res.json(result.rows);
  } catch (err) {
    res.status(500).send(err.message);
  }
});

// Inicia o servidor
app.listen(3000, () => console.log("Servidor rodando em http://localhost:3000"));
