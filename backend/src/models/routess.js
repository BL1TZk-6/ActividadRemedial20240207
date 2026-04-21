import mongoose, { Schema, model } from "mongoose";

const routesSchema = new Schema({
    origin: {
        type: String
    },
    destination: {
        type: String
    },
    distance: {
        type: String
    },
    estimatedTime: {
        type: Number
    }
}, {
    timestamps: true,
    strict: false
});

export default model ("Route", routesSchema);
