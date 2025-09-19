const express = require("express");
const router = express.Router();

const ProdutosController = require("../controllers/produtos.controllers");

router.get("/produtos", ProdutosController.listar);
router.get("/produtos/:id", ProdutosController.buscar);
router.post("/produtos",ProdutosController.cadastrar );
router.patch("/produtos/:id",ProdutosController.alterar);
router.put("/produtos",ProdutosController.atualizar );
module.exports = router;

