import mongoose, { Schema, model } from "mongoose";

const vehicleSchema = new Schema({
    plate: {
        type: String
    },
    model: {
        type: String
    },
    capacity: {
        type: Number
    },
    status: {
        type: String
    },
    driverId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Driver"
    }
}, {
    timestamps: true,
    strict: false
});

export default model("Vehicle", vehicleSchema);