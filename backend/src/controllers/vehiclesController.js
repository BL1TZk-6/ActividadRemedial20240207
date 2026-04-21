import vehicleModel from "../models/vehicles.js";

const vehicleController = {};

//Select
vehicleController.getVehicle = async (req, res) => {
    try {
        const vehicles = await vehicleModel.find();
        return res.status(200).json(vehicles);
    } catch (err) {
        res.status(500).json({ message: "Internal Server Error" });
    };
};

//Insert
vehicleController.insertVehicle = async (req, res) => {
    try {
        const { plate, model, capacity, status, driverId } = req.body;

        const newVehicle = new vehicleModel({ plate, model, capacity, status, driverId });

        await newVehicle.save();

        return res.status(200).json({ message: "Vehicle Saved Succesfully" });
    } catch (err) {
        return res.status(500).json({ message: "Internal Server Error" })
    };
};

//Delete
vehicleController.deleteVehicle = async (req, res) => {
    try {
        await vehicleModel.findByIdAndDelete(req.params.id);
        return res.status(200).json({ message: "Vehicle Deleted Succesfully" });
    } catch (err) {
        return res.status(500).json({ message: "Internal Server Error" });
    };
};

//Update
vehicleController.updateVehicle = async (req, res) => {

    try {
        const { plate, model, capacity, status, driverId } = req.body;
        await vehicleModel.findByIdAndUpdate(req.params.id, { plate, model, capacity, status, driverId });
        return res.status(200).json({message: "Vehicle Updated Succesfully"});
    } catch (err) {
        return res.status(500).json({message: "Internal Server Error"});
    };
};

export default vehicleController;