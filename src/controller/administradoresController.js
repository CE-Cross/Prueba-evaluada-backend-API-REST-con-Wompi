import administradoresModel from "../models/administradores.js";

const administradoresController = {};

administradoresController.getAdministradores = async (req, res) => {
    try {
        const administradores = await administradoresModel.find();

        return res.status(200).json(administradores);
    } catch (error) {
        console.log("error " + error);
        return res.status(500).json({ message: "Internal server error" });
    }
}

administradoresController.updateAdministrador = async (req, res) => {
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

        const updated = await administradoresModel.findByIdAndUpdate(
            req.params.id,
            {
                name,
                lastName,
                email,
                password,
                isVerified,
                loginAttempts,
                timeOut
            }, { new: true }
        );

        if (!updated) {
            return res.status(404).json({ message: "Administrador no encontrado" });
        }

        return res.status(200).json({ message: "Administrador actualizado" });
    } catch (error) {
        console.log("error " + error);
        return res.status(500).json({ message: "Internal server error" });
    }
}

administradoresController.deleteAdministrador = async (req, res) => {
    try {
        const administrador = await administradoresModel.findByIdAndDelete(req.params.id);

        if (!administrador) {
            return res.status(404).json({ message: "Administrador no encontrado" });
        }
        
        return res.status(200).json({message: "Administrador eliminado"});
    } catch (error) {
        console.log("error " + error);
        return res.status(500).json({ message: "Internal server error" });
    }
}

export default administradoresController;