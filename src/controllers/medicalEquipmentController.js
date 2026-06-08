import equipmentModel from "../models/equipment.js"
import {v2 as cloudinary} from "cloudinary";

const medicalEquipmentController = {}

//SELECT
medicalEquipmentController.getAllEquipment = async (req, res) => {
    try {
        const equipment = await equipmentModel.find();
        return res.status(200).json(equipment);
    }
    catch (error){
        console.log("error" + error);
        return res.status(500).json({message: "Internal server error"});
    }
}

//INSERT
medicalEquipmentController.insertEquipment = async (req, res) => {
    try {
        //#1- Solicito todos los a guardar
        const {
            equipmentName,
            description,
            brand,
            model,
            purchaseDate,
            maintenanceDate,
            location,
            status,
            isAvailable
        } = req.body;
        
        //#2- lleno el modelo con los datos
        const newEquipment = new equipmentModel({
            equipmentName,
            description,
            brand,
            model,
            purchaseDate,
            maintenanceDate,
            location,
            image: req.file.path,
            public_id: req.file.filename,
            status,
            isAvailable
        });

        //#3- guardo en la base de datos
        await newEquipment.save();
        return res.status(200).json({message: "Equipment creado"});
    } catch (error) {
        console.log("error" + error);
        return res.status(500).json({message: "Internal server error"});
    }
};

//Eliminar
medicalEquipmentController.deleteEquipment = async (req, res) => {
    try {
        //Buscamos cual es el conductor a eliminar
        const EquipmentFound = await equipmentModel.findById(req.params.id);

        //Eliminar la imagen de cloudinary
        await cloudinary.uploader.destroy(EquipmentFound.public_id);

        //Eliminar el conductor de la base de datos
        const EquipmentDeleted = await equipmentModel.findByIdAndDelete(req.params.id);

        if(!EquipmentDeleted){
            return res.status(404).json({message: "Equipment no encontrado"});
        }

        return res.status(200).json({message: "Equipment eliminado"});

    } catch (error) {
        console.log("error" + error);
        return res.status(500).json({message: "Internal server error"});
    }
        
}

//Update
medicalEquipmentController.updateEquipment = async (req, res) => {
    try {
        //#1 - solicito los nuevos datos
        const { equipmentName,
            description,
            brand,
            model,
            purchaseDate,
            maintenanceDate,
            location,
            status,
            isAvailable
        } = req.body;

        //Identifico que Equipment voy a actualizar
        const EquipmentFound = await equipmentModel.findById(req.params.id);

        const updatedData = {
           equipmentName,
            description,
            brand,
            model,
            purchaseDate,
            maintenanceDate,
            location,
            image: req.file.path,
            public_id: req.file.filename,
            status,
            isAvailable
        }

        if(req.file){
            //Elimino la imagen anterior de cloudinary
            await cloudinary.uploader.destroy(EquipmentFound.public_id);
            updatedData.image = req.file.path;
            updatedData.public_id = req.file.filename;
        }

        //Guardo todo lo actualzado en la base de datos
        await equipmentModel.findByIdAndUpdate(
            req.params.id, 
            updatedData,
            {new: true, });
            return res.status(200).json({message: "Equipment actualizado"});
    } catch (error) {
        console.log("error" + error);
        return res.status(500).json({message: "Internal server error"});    
    }
}

export default medicalEquipmentController;