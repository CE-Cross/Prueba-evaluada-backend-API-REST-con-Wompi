import express from "express";
import ClientesController from "../controller/clientesController.js"

const router = express.Router();

router.route("/")
.get(ClientesController.getClientes);

router.route("/:id")
.put(ClientesController.updateCliente)
.delete(ClientesController.deleteCliente);

export default router;