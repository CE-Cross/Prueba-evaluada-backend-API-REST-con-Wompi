import nodemailer from "nodemailer";
import crypto from "crypto";
import jsonwebtoken from "jsonwebtoken";
import bcryptjs from "bcryptjs";

import administradoresModel from "../models/administradores.js";

import { config } from "../../config.js";
import { error, info } from "console";

const registerAdministradoresController = {};

registerAdministradoresController.register = async (req, res) => {
    try {
        const {
            name,
            lastName,
            email,
            password,
            isVerified,
            loginAttempts,
            timeOut
        } = req.body;

        const existAdministrador = await administradoresModel.findOne({ email });

        if (existAdministrador) {
            return res.status(400).json({ message: "Email already in use" });
        }

        const passwordHash = await bcryptjs.hash(password, 10);

        const newAdministrador = new administradoresModel({
            name,
            lastName,
            email,
            password: passwordHash,
            isVerified,
            loginAttempts,
            timeOut
        });

        await newAdministrador.save();

        const verificationCode = crypto.randomBytes(3).toString("hex");

        const tokenCode = jsonwebtoken.sign(
            { email, verificationCode },
            config.JWT.secret,
            { expiresIn: "15m" }
        );

        res.cookie("verificationTokenCookie", tokenCode, { maxage: 15 * 60 * 1000 });

        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: config.email.user_email,
                pass: config.email.user_password
            }
        });

        const mailOptions = {
            from: config.email.user_email,
            to: email,
            subject: "Verificación de cuenta",
            text: "Para verificar tu cuenta, utiliza este código " + verificationCode + " expira en 15 minutos"
        }

        transporter.sendMail(mailOptions, (error, info) => {
            if (error) {
                console.log("error " + error);
                return res.status(500).json({ message: "Error" });
            }

            res.status(200).json({ message: "Email send" });
        });
    } catch (error) {
        console.log("error " + error);
        return res.status(500).json({ message: "Internal server error" });
    }
}

registerAdministradoresController.verifyCode = async (req, res) => {
    try {
        const { verificationCodeRequest } = req.body;

        const token = req.cookies.verificationTokenCookie;

        const decoded = jsonwebtoken.verify(token, config.JWT.secret);

        const { email, verificationCode: storedCode } = decoded;

        if (verificationCodeRequest !== storedCode) {
            return res.status(400).json({ message: "Invalid code" });
        }

        const administrador = await administradoresModel.findOne({ email });
        administrador.isVerified = true;

        administrador.save();

        res.clearCookie("verificationTokenCookie");

        res.json({ message: "Email verified successfully" });
    } catch (error) {
        console.log("error " + error);
        return res.status(500).json({ message: "Internal server error" });
    }
}

export default registerAdministradoresController;