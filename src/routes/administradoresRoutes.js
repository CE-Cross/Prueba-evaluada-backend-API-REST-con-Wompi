import express from "express";
import AdministradoresController from "../controller/administradoresController.js"

const router = express.Router();

router.route("/")
.get(AdministradoresController.getAdministradores);

router.route("/:id")
.put(AdministradoresController.updateAdministrador)
.delete(AdministradoresController.deleteAdministrador);

export default router;