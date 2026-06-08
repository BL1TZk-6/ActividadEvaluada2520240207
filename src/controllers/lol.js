import deliveryDrivers from "../models/deliveryDrivers.js";
import {v2 as cloudinary} from "cloudinary";

const deliveryDriversController = {}

//SELECT
deliveryDriversController.getAllDrivers = async (req, res) => {
    try {
        const drivers = await deliveryDrivers.find();
        return res.status(200).json(drivers);
    }
    catch (error){
        console.log("error" + error);
        return res.status(500).json({message: "Internal server error"});
    }
}

//INSERT
deliveryDriversController.insertDrivers = async (req, res) => {
    try {
        //#1- Solicito todos los a guardar
        const {name, phone, cars, isActive} = req.body;
        
        //#2- lleno el modelo con los datos
        const newDriver = new deliveryDrivers({
            name,
            phone,
            image: req.file.path,
            public_id: req.file.filename,
            cars,
            isActive
        });

        //#3- guardo en la base de datos
        await newDriver.save();
        return res.status(200).json({message: "Driver creado"});
    } catch (error) {
        console.log("error" + error);
        return res.status(500).json({message: "Internal server error"});
    }
};

//Eliminar
deliveryDriversController.deleteDriver = async (req, res) => {
    try {
        //Buscamos cual es el conductor a eliminar
        const driverFound = await deliveryDrivers.findById(req.params.id);

        //Eliminar la imagen de cloudinary
        await cloudinary.uploader.destroy(driverFound.public_id);

        //Eliminar el conductor de la base de datos
        const driverDeleted = await deliveryDrivers.findByIdAndDelete(req.params.id);

        if(!driverDeleted){
            return res.status(404).json({message: "Driver no encontrado"});
        }

        return res.status(200).json({message: "Driver eliminado"});

    } catch (error) {
        console.log("error" + error);
        return res.status(500).json({message: "Internal server error"});
    }
        
}

//Update
deliveryDriversController.updateDriver = async (req, res) => {
    try {
        //#1 - solicito los nuevos datos
        const { name, phone, cars, isActive} = req.body;

        //Identifico que Driver voy a actualizar
        const driverFound = await deliveryDrivers.findById(req.params.id);

        const updatedData = {
            name, phone, cars, isActive
        }

        if(req.file){
            //Elimino la imagen anterior de cloudinary
            await cloudinary.uploader.destroy(driverFound.public_id);
            updatedData.image = req.file.path;
            updatedData.public_id = req.file.filename;
        }

        //Guardo todo lo actualzado en la base de datos
        await deliveryDrivers.findByIdAndUpdate(
            req.params.id, 
            updatedData,
            {new: true, });
            return res.status(200).json({message: "Driver actualizado"});
    } catch (error) {
        console.log("error" + error);
        return res.status(500).json({message: "Internal server error"});    
    }
}

export default deliveryDriversController;