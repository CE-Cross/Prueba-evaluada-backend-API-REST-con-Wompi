import clientesModel from "../models/clientes.js";

const ClientesController = {};

ClientesController.getClientes = async (req, res) => {
    try {
        const clientes = await clientesModel.find();

        return res.status(200).json(clientes);
    } catch (error) {
        console.log("error " + error);
        return res.status(500).json({ message: "Internal server error" });
    }
}

ClientesController.updateCliente = async (req, res) => {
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

        const updated = await clientesModel.findByIdAndUpdate(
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
            return res.status(404).json({ message: "Cliente no encontrado" });
        }

        return res.status(200).json({ message: "Cliente actualizado" });
    } catch (error) {
        console.log("error " + error);
        return res.status(500).json({ message: "Internal server error" });
    }
}

ClientesController.deleteCliente = async (req, res) => {
    try {
        const cliente = await clientesModel.findByIdAndDelete(req.params.id);

        if (!cliente) {
            return res.status(404).json({ message: "Cliente no encontrado" });
        }
        
        return res.status(200).json({message: "Cliente eliminado"});
    } catch (error) {
        console.log("error " + error);
        return res.status(500).json({ message: "Internal server error" });
    }
}

export default ClientesController;