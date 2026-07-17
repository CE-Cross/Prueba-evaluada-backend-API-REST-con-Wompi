import mongoose, { Schema, model } from "mongoose";
import clientesModel from "../models/clientes.js";

const boletosSchema = new Schema({
    customerId: {
        type: mongoose.Types.ObjectId,
        ref: clientesModel
    },
    quantity: { type: Number },
    purchaseDate: { type: Date },
    total: { type: Number },
    paymentStatus: { type: String },
    transactionId: { type: String }
}, {
    timestamps: true,
    strict: false
});

export default model("boletosModel", boletosSchema);