import express from "express";
import recoveryClientePasswordController from "../controller/recoveryPasswordClienteController.js"

const router = express.Router();

router.route("/")
.post(recoveryClientePasswordController.requestCode);

router.route("/verifyCode").
post(recoveryClientePasswordController.verifyCode);

router.route("/newPassword");
post(recoveryClientePasswordController.newPassword)

export default router;