import clientModel from "../models/clients.js";

const ClientsController = {};

//Select
ClientsController.getClient = async (req, res) => {
    try {
        const clients = await clientModel.find();
        return res.status(200).json(clients);
    } catch(error){
        console.log("error" + error);
        return res.status(500).json({message: "Internal Server Error"})
    }
};

//Update
ClientsController.updateClient = async (req, res) => {
    try {
        let {
            name,
            lastName,
            email,
            password,
            phone,
            address,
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

        const ClientUpdated = await clientModel.findByIdAndUpdate(
            req.params.id,
            {
                name,
                lastName,
                email,
                password,
                phone,
                address,
                isVerified,
                loginAttemps,
                timeOut
            },
            { new: true},
        );
        if(!ClientUpdated){
            return res.status(404).json({message: "Customer not found"})
        }
        return res.status(200).json({message: "Customer updated"})
    } catch (error) { 
        console.log("error " + error);
        return res.statu(500).json({message: "Internal server error"});
    }
};

//Eliminar 

ClientsController.deleteClient = async (req, res) => {
    try {
        const DeleteClient = clientModel.findByIdAndDelete(req.params.id);

        //En caso de no encontra el id no se puede eliminar
        if (!DeleteClient){
            return res.status(404).json({message: "Client not found"})
        }
    } catch (error) {
        console.log("error " + error);
        return res.status(500).json({message: "Internal Server Error"})
    }
};

export default ClientsController;