import routesModel from "../models/routess.js";

const routesController = {};

//Select
routesController.getRoute = async (req, res) => {
    try {
        const routes = await routesModel.find();
        return res.status(200).json(routes);
    } catch (err) {
        res.status(500).json({ message: "Internal Server Error" });
    };
};

//Insert
routesController.insertRoute = async (req, res) => {
    try {
        const { origin, destiation, distance, estimatedTime } = req.body;

        const newRoute = new routesModel({ origin, destiation, distance, estimatedTime });

        await newRoute.save();

        return res.status(200).json({ message: "Route Saved Succesfully" });
    } catch (err) {
        return res.status(500).json({ message: "Internal Server Error" })
    };
};

//Delete
routesController.deleteRoute = async (req, res) => {
    try {
        await routesModel.findByIdAndDelete(req.params.id);
        return res.status(200).json({ message: "Route Deleted Succesfully" });
    } catch (err) {
        return res.status(500).json({ message: "Internal Server Error" });
    };
};

//Update
routesController.updateRoute = async (req, res) => {

    try {
        const { origin, destiation, distance, estimatedTime } = req.body;
        await vehicleModel.findByIdAndUpdate(req.params.id, { origin, destiation, distance, estimatedTime });
        return res.status(200).json({ message: "Route Updated Succesfully" });
    } catch (err) {
        return res.status(500).json({ message: "Internal Server Error" });
    };
};

export default routesController;