import patientModel from "../models/patients.js"
import {v2 as cloudinary} from "cloudinary"

//Array de funciones
const patientController = {};


//SELECT
patientController.getPatient = async (req, res) => {
    try{
        const patients = await patientModel.find();
        return res.status(200).json(patients);
    } catch(error){
            console.log("error" + error);
            return res.status(500).json({message: "Internal Server Error"})
        }
};

//UPDATE
patientController.updatePatient = async (req, res) => {
    try {
    //#1 solicitamo los nuevos datos
    const {
    name,
    lastName,
    email,
    password,
    birthDate,
    phone,
    address,
    bloodType,
    phoneEmergencyContacts,
    isVerified
    } = req.body;

    //validaciones
    name = name?.trim()
    email = email?.trim()

    //valores requires
    if(!name || !email){
        return res.status(400).json({message: "Fields Requiered"})
    }

    //Validación de fechas
    if (birthdate !== undefined && (new Date(birthdate) > new Date() || new Date(birthdate) < new Date("1901-01-01"))){
        return res.status(400).json({message: "invalid date"})
    }

    //#2- solo incluyo los campos que realmente vienen en el body
    const updates = { 
        name,
        lastName,
        email,
        password,
        birthDate,
        phone,
        address,
        bloodType,
        phoneEmergencyContacts,
        profilePhoto: req.file.path,
        public_id: req.file.filename,
        isVerified
    };

    const patientUpdated = await patientModel.findByIdAndUpdate(
        req.params.id,
        updates,
        { new: true},
    );

    if(!patientUpdated){
        return res.status(404).json({message: "patient not found"})
    }

    return res.status(200).json({message: "patient Updated"})

    } catch (error) {
        console.log("error " + error);
        return res.status(500).json({ message: "Internal server error"});
    }
};

//Eliminar 

patientController.deletePatient = async (req, res ) => {
    try {

        const patientFound = await patientModel.findById(req.params.id);

        //Eliminar la imagen de cloudinary
        await cloudinary.uploader.destroy(patientFound.public_id);

        const deletedpatient = await model.findByIdAndDelete(req.params.id);

        //Si no se elimina es por que no encontró el id
        if(!deletedpatient){
            return res.status(404).json({message: "patient not found"})
        }

        return res.status(200).json({message: "patient deleted"})
    } catch (error) {
        console.log("error" + error);
        return res.status(500).json({message: "Internal Server Error"});
    }
};

export default patientController;