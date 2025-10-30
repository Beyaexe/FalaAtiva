// server.js
const express = require("express");
const oracledb = require("oracledb");
const path = require("path");
const session = require("express-session");

const app = express();
app.use(express.json());

// =============================
// 🔐 Sessão
// =============================
app.use(session({
  name: "sid",
  secret: "senhamuitoforte123",
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: false,
    sameSite: "lax",
    httpOnly: true,
    maxAge: 1000 * 60 * 60 * 4 // 4 horas
  }
}));

// =============================
// 📁 Diretório público
// =============================
const PUBLIC = path.join(__dirname, "public");

// =============================
// 🧠 Middleware de verificação de sessão
// =============================
function checkSession(req, res, next) {
  const url = req.originalUrl;

  // Permitir acesso livre a páginas públicas e assets
  const publicPaths = [
    "/",
    "/index.html",
    "/login.html",
    "/cadastro.html",
    "/login",  
    "/cadastro"
  ];

  const isAsset = url.match(/\.(css|js|png|jpg|jpeg|gif|ico|svg|woff2?|ttf)$/i);

  if (publicPaths.includes(url) || isAsset) {
    return next();
  }

  if (req.session && req.session.usuario) {
    return next();
  }

  return res.redirect("/login.html");
}


// ✅ Aplica o middleware antes de servir arquivos
app.use(checkSession);

// ✅ Agora serve os arquivos estáticos
app.use(express.static(PUBLIC, { index: false }));

// =============================
// 🌐 Rotas HTML
// =============================
app.get("/", (req, res) => res.sendFile(path.join(PUBLIC, "index.html")));
app.get("/index.html", (req, res) => res.sendFile(path.join(PUBLIC, "index.html")));
app.get("/login.html", (req, res) => res.sendFile(path.join(PUBLIC, "login.html")));
app.get("/cadastro.html", (req, res) => res.sendFile(path.join(PUBLIC, "cadastro.html")));
app.get("/home.html", (req, res) => res.sendFile(path.join(PUBLIC, "home.html")));
app.get("/perfil.html", (req, res) => res.sendFile(path.join(PUBLIC, "perfil.html")));

// =============================
// 🗄️ Banco
// =============================
const dbConfig = {
  user: "system",
  password: "root",
  connectString: "localhost/XE"
};

// =============================
// 👤 Cadastro
// =============================
app.post("/cadastro", async (req, res) => {
  const { nome, email, senha } = req.body;
  if (!nome || !email || !senha) return res.status(400).json({ erro: "Campos obrigatórios faltando." });

  let conn;
  try {
    conn = await oracledb.getConnection(dbConfig);
    const check = await conn.execute(
      `SELECT COUNT(*) AS TOTAL FROM USUARIOS WHERE EMAIL = :email`,
      { email },
      { outFormat: oracledb.OUT_FORMAT_OBJECT }
    );

    if (check.rows && check.rows.length > 0 && Number(check.rows[0].TOTAL) > 0) {
      return res.status(400).json({ erro: "Email já cadastrado." });
    }

    await conn.execute(
      `INSERT INTO USUARIOS (NOME, EMAIL, SENHA_HASH, DATA_CRIACAO)
       VALUES (:nome, :email, :senha, SYSDATE)`,
      { nome, email, senha },
      { autoCommit: true }
    );

    res.json({ mensagem: "Usuário cadastrado com sucesso!" });
  } catch (err) {
    console.error("ERRO ORACLE:", err);
    res.status(500).json({ erro: err.message || "Erro no servidor" });
  } finally {
    if (conn) try { await conn.close(); } catch (e) { console.error(e); }
  }
});

// =============================
// 🔑 Login
// =============================
app.post("/login", async (req, res) => {
  const { email, senha } = req.body;
  let conn;
  try {
    conn = await oracledb.getConnection(dbConfig);
    const result = await conn.execute(
      `SELECT ID_USUARIO, NOME, EMAIL FROM USUARIOS WHERE EMAIL = :email AND SENHA_HASH = :senha`,
      { email, senha },
      { outFormat: oracledb.OUT_FORMAT_OBJECT }
    );

    if (result.rows && result.rows.length > 0) {
      const usuario = result.rows[0];
      req.session.usuario = { id: usuario.ID_USUARIO, nome: usuario.NOME, email: usuario.EMAIL };
      return res.json({ sucesso: true, mensagem: "Login efetuado com sucesso!" });
    } else {
      return res.status(401).json({ sucesso: false, mensagem: "Credenciais inválidas." });
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ erro: err.message || "Erro no servidor" });
  } finally {
    if (conn) try { await conn.close(); } catch (e) { console.error(e); }
  }
});

// =============================
// 🔍 Verifica Sessão
// =============================
app.get("/sessao", (req, res) => {
  if (req.session && req.session.usuario) {
    return res.json({ logado: true, nome: req.session.usuario.nome });
  }
  res.json({ logado: false });
});


// =============================
// 🚪 Logout
// =============================
app.post("/logout", (req, res) => {
  req.session.destroy(err => {
    if (err) {
      console.error("Erro ao destruir sessão:", err);
      return res.status(500).json({ erro: "Erro ao sair." });
    }
    res.clearCookie("sid");
    res.json({ ok: true });
  });
});

// =============================
// 🚀 Start
// =============================
app.listen(3000, () => console.log("Servidor rodando em http://localhost:3000"));
