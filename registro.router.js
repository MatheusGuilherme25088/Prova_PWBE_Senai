const express = require("express");
const router = express.Router();

const RegistroController = require("../controllers/registro.controllers");

router.get("/registro", RegistroController.listar);
router.get("/registro/:id", RegistroController.buscar);
router.post("/registro",RegistroController.cadastrar );
module.exports = router;