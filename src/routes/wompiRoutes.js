import express from "express";
import wompiController from "../controller/wompiController.js"

const router = express.Router();

router.route("/")
.get(wompiController.generarToken);

router.route("/paymentTest")
.post(wompiController.paymentTest);

router.route("/payment3ds")
.post(wompiController.payment3ds);

export default router;