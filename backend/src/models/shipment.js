import mongoose, { Schema, model } from "mongoose";

const shipmentSchema = new Schema({
    packageId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Package"
    },
    routeId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Route"
    },
    driverId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Driver"
    },
    vehicleId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Vehicle"
    },
    departureDate: {
        type: Date
    },
    deliveryDate: {
        type: Date
    },
    status: {
        type: String
    }
    
},
{
    timestamps: true,
    strict: false
});

export default model ("Shipment", shipmentSchema);