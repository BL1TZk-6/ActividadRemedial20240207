import driverModel from "../models/drivers.js";

const DriverController = {};

//Select
DriverController.getDriver = async (req, res) => {
    try {
        const drivers = await driverModel.find();
        return res.status(200).json(drivers);
    } catch(error){
        console.log("error" + error);
        return res.status(500).json({message: "Internal Server Error"})
    }
};

//Update
DriverController.updateDriver = async (req, res) => {
    try {
        let {
            name,
            lastName,
            liscenseNumber,
            email,
            password,
            phone,
            address,
            isActive,
            isVerified,
            loginAttemps,
            timeOut
        } = req.body

        //Validaciones
        name = name?.trim()
        email = email?.trim()

        //Valores requeridos
        if(!name || !email || password){
            return res.status(400).json({message: "Fields Requiered"})
        }

        const DriverUpdated = await driverModel.findByIdAndUpdate(
            req.params.id,
            {
                name,
                lastName,
                email,
                password,
                liscenseNumber,
                phone,
                address,
                isVerified,
                isActive,
                loginAttemps,
                timeOut
            },
            { new: true},
        );
        if(!DriverUpdated){
            return res.status(404).json({message: "Driver not found"})
        }
        return res.status(200).json({message: "Driver updated"})
    } catch (error) { 
        console.log("error " + error);
        return res.statu(500).json({message: "Internal server error"});
    }
};

//Eliminar 

DriverController.deleteDriver = async (req, res) => {
    try {
        const DeleteDriver = driverModel.findByIdAndDelete(req.params.id);

        //En caso de no encontra el id no se puede eliminar
        if (!DeleteDriver){
            return res.status(404).json({message: "Driver not found"})
        }
    } catch (error) {
        console.log("error " + error);
        return res.status(500).json({message: "Internal Server Error"})
    }
};

export default DriverController;