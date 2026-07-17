import express from "express";
import recoveryAdministradoresPasswordController from "../controller/recoveryPasswordAdministradorController.js"

const router = express.Router();

router.route("/")
.post(recoveryAdministradoresPasswordController.requestCode);

router.route("/verifyCode").
post(recoveryAdministradoresPasswordController.verifyCode);

router.route("/newPassword");
post(recoveryAdministradoresPasswordController.newPassword)

export default router;