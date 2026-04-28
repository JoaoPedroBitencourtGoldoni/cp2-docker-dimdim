const express = require("express");
const redis = require("redis");

const app = express();
app.use(express.json());

const client = redis.createClient({
  url: `redis://${process.env.DB_HOST}:6379`
});

client.connect();

app.get("/", (req, res) => {
  res.send("API DimDim rodando com Docker e Redis!");
});

app.post("/clientes", async (req, res) => {
  const { id, nome, email } = req.body;

  await client.hSet(`cliente:${id}`, {
    id,
    nome,
    email
  });

  res.status(201).json({
    mensagem: "Cliente criado com sucesso",
    id,
    nome,
    email
  });
});

app.get("/clientes/:id", async (req, res) => {
  const { id } = req.params;

  const cliente = await client.hGetAll(`cliente:${id}`);

  if (!cliente.id) {
    return res.status(404).json({
      mensagem: "Cliente não encontrado"
    });
  }

  res.json(cliente);
});

app.put("/clientes/:id", async (req, res) => {
  const { id } = req.params;
  const { nome, email } = req.body;

  await client.hSet(`cliente:${id}`, {
    id,
    nome,
    email
  });

  res.json({
    mensagem: "Cliente atualizado com sucesso",
    id,
    nome,
    email
  });
});

app.delete("/clientes/:id", async (req, res) => {
  const { id } = req.params;

  await client.del(`cliente:${id}`);

  res.json({
    mensagem: "Cliente deletado com sucesso"
  });
});

app.listen(3000, () => {
  console.log("Servidor rodando na porta 3000");
});