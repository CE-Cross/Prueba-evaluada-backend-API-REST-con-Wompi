import express from "express";
import registerClientesController from "../controller/registerClientesController.js"

const router = express.Router();

router.route("/")
.post(registerClientesController.register);

router.route("/verifyCode").
post(registerClientesController.verifyCode);

export default router;