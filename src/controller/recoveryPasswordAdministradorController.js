import nodemailer from "nodemailer";
import crypto from "crypto";
import jsonwebtoken from "jsonwebtoken";
import bcryptjs from "bcryptjs";

import { config } from "../../config.js"

import administradoresModel from "../models/administradores.js";
import { error, info } from "console";

const recoveryPasswordAdministradorController = {};

recoveryPasswordAdministradorController.requestCode = async (req, res) => {
    try {
        const { email } = req.body;

        const userFound = await administradoresModel.findOne({ email });

        if (!userFound) {
            return res.status(404).json({ message: "User not found" });
        }

        const randomCode = crypto.randomBytes(3).toString("hex");

        const token = jsonwebtoken.sign(
            { email, randomCode, userType: "Administrador", verified: false },
            config.JWT.secret,
            { expiresIn: "15m" }
        );

        res.cookie("recoveryCookie", token, { maxAge: 15 * 60 * 1000 });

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
            subject: `${randomCode}. Código de recuperación de contraseña`,
            text: "Usa el siguiente código " + randomCode + " el código vence en 15 minutos"
        }

        transporter.sendMail(mailOptions, (error, info) => {
            if (error) {
                console.log(error);
                return res.status(500).json({ message: "Error" });
            }

            res.status(200).json({ message: "Email sent" });
        });
    } catch (error) {
        console.log("error " + error);
        return res.status(500).json({ message: "Internal server error" });
    }
}

recoveryPasswordAdministradorController.verifyCode = async (req, res) => {
    try {
        const { code } = req.body;

        const token = req.cookies.recoveryCookie;

        const decoded = jsonwebtoken.verify(token, config.JWT.secret);

        if (code !== decoded.randomCode) {
            return res.status(400).json({ message: "Invalid code" });
        }

        const newToken = jsonwebtoken.sign(
            { email: decoded.email, userType: "Administrador", verified: true },
            config.JWT.secret,
            { expiresIn: "15m" }
        );

        res.cookie("recoveryPassword", newToken, { maxAge: 15 * 60 * 1000 });

        return res.status(200).json({ message: "Code verified successfully" });
    } catch (error) {
        console.log("error " + error);
        return res.status(500).json({ message: "Internal server error" });
    }
}

recoveryPasswordAdministradorController.newPassword = async (req, res) => {
    try {
        const { newPassword, confirmedPassword } = req.body;

        if (newPassword !== confirmedPassword) {
            return res.status(400).json({ message: "Passwords doesn't match" });
        }

        const token = req.cookies.recoveryCookie;

        const decoded = jsonwebtoken.verify(token, config.JWT.secret);

        if (!decoded.verified) {
            return res.status(400).json({ message: "Code not verified" });
        }

        const passwordHash = await bcryptjs.hash(newPassword, 10);
        
        await administradoresModel.findOneAndUpdate(
            { email: decoded.email },
            { password: passwordHash },
            { new: true }
        );

        res.clearCookie("recoveryCookie");

        return res.status(200).json({ message: "Password updated" });
    } catch (error) {
        console.log("error " + error);
        return res.status(500).json({ message: "Internal server error" });
    }
}

export default recoveryPasswordAdministradorController;