const express = require("express");
const cors = require("cors");

const ClientesRouter = require("./src/router/clientes.router");
const ProdutosRouter = require("./src/router/produtos.router");
const RegistroRouter = require("./src/router/registro.router");

const app = express();

app.use(cors());
app.use(express.json());

app.use(ClientesRouter);
app.use(ProdutosRouter);
app.use(RegistroRouter);

app.listen(3000, () => {
    console.log("Servidor Online na porta 3000");
});
