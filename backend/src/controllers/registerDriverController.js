import nodemailer from "nodemailer"; //Envio de correos
import crypto from "crypto"; //Generación de código aleatorio
import jsonwebtoken from "jsonwebtoken"; //Token
import bcryptjs from "bcryptjs"; //Encriptación
import { config } from "../../config.js";

import driverModel from "../models/drivers.js";

const registerDriverController = {};

registerDriverController.register = async (req, res) => {
    const {
        name,
        lastName,
        email,
        liscenseNumber,
        isActive,
        password,
        phone,
        isVerified
    } = req.body;

    try{
        const existingClient = await driverModel.findOne({email});
        if(existingClient){
            return res.status(400).json({message: "Email Already Registered"});
        };

        const passwordHash = await bcryptjs.hash(password, 10);

        const randomNumber = crypto.randomBytes(3).toString("hex");

        const token = jsonwebtoken.sign({
            randomNumber,
            name,
            lastName,
            email,
            liscenseNumber,
            isActive,
            phone,
            password: passwordHash,
            isVerified,
        },
        config.JWT.secret,
        {expiresIn: "15m"},
    );

    res.cookie("registrationCookie", token, { maxAge: 15 * 60 * 1000 });

    const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: config.email.user_email,
            pass: config.email.user_password,
        },

    })

    const mailOptions = {
        from: config.email.user_email,
        to: email,
        subject: "Verificación de Usuario",
        text: "Para verificar su cuenta, utilice el siguiente código: "
            + randomNumber + " Este código expira en 15 minutos."
    }

    transporter.sendMail(mailOptions, (error, info) => {
        if (error) {
            console.log("error" + error)
            return res.status(500).json({ message: "Mail Service Error" })
        }
        return res.status(200).json({ message: "Email Sent Succesfully" })
    });


    }catch(err){
        console.log("error", err);
        return res.status(500).json({ message: "Internal Server Error" })
    };
};


registerDriverController.verifyCode = async (req, res) => {
    try {
        //Solicitar el coódigo enviado en el frontend
        const { verificationCodeRequest } = req.body;

        //Obtener el token de las cookies
        const token = req.cookies.registrationCookie

        //Extracción de la info de la token
        const decoded = jsonwebtoken.verify(token, config.JWT.secret);

        const {
            randomNumber: storedCode,
            name,
            lastName,
            email,
            liscenseNumber,
            isActive,
            password,
            phone,
            isVerified
        } = decoded

        //Comparar lo ingresado por el usuario con el código del token
        if (verificationCodeRequest !== storedCode) {
            return res.status(400).json({ message: "Invalid Code" })
        }

        const newCustomer = new driverModel({
            name,
            lastName,
            email,
            liscenseNumber,
            isActive,
            password,
            phone,
            isVerified
        });

        await newCustomer.save();

        // Eliminar la cookie de registro
        res.clearCookie("registrationCookie");

        return res.status(200).json({message: "Driver Created Succesfully"})

    } catch (error) {
        console.log("error", error);
        return res.status(500).json({ message: "Internal Server Error" })
    };
};

export default registerDriverController;