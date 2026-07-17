import express from "express";
import boletosController from "../controller/boletosController.js";
import { validateAuthCookie } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.route("/")
.get(validateAuthCookie(["Administrador"]), boletosController.getBoletos)
.post(validateAuthCookie(["Cliente"]), boletosController.insertBoleto);

router.route("/:id")
.put(validateAuthCookie(["Administrador, Cliente"]), boletosController.updateBoleto)
.delete(validateAuthCookie(["Administrador"]), boletosController.deleteBoleto);

export default router;