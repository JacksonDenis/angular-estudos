const express = require("express");
const bodyParser = require("body-parser");
const jwt = require("jsonwebtoken");
const cors = require("cors");
const app = express();
const signingKey = require('crypto').randomBytes(32);
if (!process.env.DEMO_EMAIL || !process.env.DEMO_PASSWORD) {
  throw new Error('Defina DEMO_EMAIL e DEMO_PASSWORD com dados fictícios para executar o exemplo.');
}
const port = 3000;

app.use(bodyParser.json());
app.use(cors());

app.post("/sign", (req, res) => {
  const email = process.env.DEMO_EMAIL;
  const password = process.env.DEMO_PASSWORD;

  if (req.body.email === email && req.body.password === password) {
    const data = {
      nome: 'Usuário de demonstração',
      email,
      role: ["sysAdmin"],
    };

    const token = jwt.sign({ data }, signingKey, {
      expiresIn: 100000,
    });

    return res.json({ token: token });
  }

  res.status(500).json({ message: "Usuário ou senha incorreta" });
});

app.listen(port, '127.0.0.1', () => {
  console.log(`Link => http://localhost:${port}`);
});
