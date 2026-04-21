import packageModel from "../models/packages.js";

const packageController = {};

//Select
packageController.getPackage = async (req, res) => {
    try {
        const packages = await packageModel.find();
        return res.status(200).json(packages);
    } catch (err) {
        res.status(500).json({ message: "Internal Server Error" });
    };
};

//Insert
packageController.insertPackage = async (req, res) => {
    const { trackingNumber, weight, dimensions, description, senderId, recieverId, status } = req.body;

    const newPackage = new packageModel({ trackingNumber, weight, dimensions, description, senderId, recieverId, status });

    await newPackage.save();

    return res.status(200).json({ message: "Package Saved Succesfully" });
};

//Delete
packageController.deletePackage = async (req, res) => {
    try {
        await packageModel.findByIdAndDelete(req.params.id);
        return res.status(200).json({ message: "Package Deleted Succesfully" });
    } catch (err) {
        return res.status(500).json({ message: "Internal Server Error" });
    };
};

//Update
packageController.updatePackage = async (req, res) => {

    try {
        const { trackingNumber, weight, dimensions, description, senderId, recieverId, status } = req.body;
        await packageModel.findByIdAndUpdate(req.params.id, { trackingNumber, weight, dimensions, description, senderId, recieverId, status });
        return res.status(200).json({message: "Package Updated Succesfully"});
    } catch (err) {
        return res.status(500).json({message: "Internal Server Error"});
    };
};

export default packageController;