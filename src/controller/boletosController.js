import boletosModel from "../models/boletos.js";

const boletosController = {};

boletosController.getBoletos = async (req, res) => {
    try {
        const boletos = await boletosModel.find().populate("customerId", "name email");

        return res.status(200).json(boletos);
    } catch (error) {
        console.log("error " + error);
        return res.status(500).json({ message: "Internal server error" });
    }
}

boletosController.insertBoleto = async (req, res) => {
    try {
        const {
            customerId,
            quantity,
            purchaseDate,
            total,
            paymentStatus,
            transactionId
        } = req.body;

        const newBoleto = new boletosModel({
                customerId,
                quantity,
                purchaseDate,
                total,
                paymentStatus,
                transactionId
            }
        );

        await newBoleto.save();

        return res.status(201).json({ message: "Boleto creado" });
    } catch (error) {
        console.log("error " + error);
        return res.status(500).json({ message: "Internal server error" });
    }
}

boletosController.updateBoleto = async (req, res) => {
    try {
        const {
            customerId,
            quantity,
            purchaseDate,
            total,
            paymentStatus,
            transactionId
        } = req.body;

        const updated = await boletosModel.findByIdAndUpdate(
            req.params.id,
            {
                customerId,
                quantity,
                purchaseDate,
                total,
                paymentStatus,
                transactionId
            }, { new: true }
        );

        if (!updated) {
            return res.status(404).json({ message: "Boleto no encontrado" });
        }

        return res.status(200).json({ message: "Boleto actualizado" });
    } catch (error) {
        console.log("error " + error);
        return res.status(500).json({ message: "Internal server error" });
    }
}

boletosController.deleteBoleto = async (req, res) => {
    try {
        const boleto = await boletosModel.findByIdAndDelete(req.params.id);

        if (!boleto) {
            return res.status(404).json({ message: "Boleto no encontrado" });
        }

        return res.status(200).json({ message: "Boleto eliminado" });
    } catch (error) {
        console.log("error " + error);
        return res.status(500).json({ message: "Internal server error" });
    }
}

export default boletosController;