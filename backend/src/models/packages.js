import mongoose, { Schema, model } from "mongoose";

const packageSchema = new Schema({
    trackingNumber: {
        type: Number
    },
    weight: {
        type: String
    },
    dimensions: {
        type: String
    },
    description: {
        type: String
    },
    senderId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Driver"
    },
    receiverId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Clients"
    },
    status: {
        type: String
    }
}, {
    timestamps: true,
    strict: false
})

export default model("Package", packageSchema);