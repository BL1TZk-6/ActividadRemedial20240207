import shipmentModel from "../models/shipment.js";

const shipmentController = {};

//Select
shipmentController.getShipment = async (req, res) => {
    try {
        const shipments = await shipmentModel.find();
        return res.status(200).json(shipments);
    } catch (err) {
        res.status(500).json({ message: "Internal Server Error" });
    };
};

//Insert
shipmentController.insertShipment = async (req, res) => {
    try {
        const { packageId, routeId, driverid, vehicleId, departureDate, deliveryDate, status } = req.body;

        const newShipment = new shipmentModel({ packageId, routeId, driverid, vehicleId, departureDate, deliveryDate, status });

        await newShipment.save();

        return res.status(200).json({ message: "Vehicle Saved Succesfully" });
    } catch (err) {
        return res.status(500).json({ message: "Internal Server Error" })
    };
};

//Delete
shipmentController.deleteShipment = async (req, res) => {
    try {
        await shipmentModel.findByIdAndDelete(req.params.id);
        return res.status(200).json({ message: "Shipment Deleted Succesfully" });
    } catch (err) {
        return res.status(500).json({ message: "Internal Server Error" });
    };
};

//Update
shipmentController.updateShipment = async (req, res) => {

    try {
        const { packageId, routeId, driverid, vehicleId, departureDate, deliveryDate, status } = req.body;
        await vehicleModel.findByIdAndUpdate(req.params.id, { packageId, routeId, driverid, vehicleId, departureDate, deliveryDate, status });
        return res.status(200).json({message: "Shipment Updated Succesfully"});
    } catch (err) {
        return res.status(500).json({message: "Internal Server Error"});
    };
};

export default shipmentController;
