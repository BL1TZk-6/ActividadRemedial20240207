import mongoose, { Schema, model } from "mongoose";

const driverSchema = new Schema ({
    name: {
        type: String
    },
    lastName: {
        type: String
    },
    liscenseNumber: {
        type: String
    },
    phone: {
        type: String
    },
    email: {
        type: String
    },
    password: {
        type: String
    },
    isActive: {
        type: Boolean
    },
    isVerified: {
        type: Boolean
    },
    loginAttempts: {
        type: Number
    },
    timeOut: {
        type: Boolean
    }

}, {
    timestamps: true,
    strict: false
});

export default model ("Driver", driverSchema);