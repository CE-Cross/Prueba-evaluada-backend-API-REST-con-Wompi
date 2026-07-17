import mongoose, {Schema, model} from "mongoose";

const administradoresSchema = new Schema({
    name: {type: String},
    lastName: {type: String},
    email: {type: String},
    password: {type: String},
    isVerified: {type: Boolean},
    loginAttempts: {type: Number},
    timeOut: {type: Date}
}, {
    timestamps: true,
    strict: false
});

export default model("administradoresModel", administradoresSchema);