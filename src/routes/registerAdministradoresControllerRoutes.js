import express from "express";
import registerAdministradoresController from "../controller/registerAdministradoresController.js"

const router = express.Router();

router.route("/")
.post(registerAdministradoresController.register);

router.route("/verifyCode").
post(registerAdministradoresController.verifyCode);

export default router;