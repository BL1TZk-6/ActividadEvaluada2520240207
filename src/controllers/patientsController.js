import customerModel from "../models/customers.js"
import bcryptjs from "bcryptjs"

//Array de funciones
const customerController = {};


//SELECT
customerController.getCustomer = async (req, res) => {
    try{
        const customers = await customerModel.find();
        return res.status(200).json(customers);
    } catch(error){
            console.log("error" + error);
            return res.status(500).json({message: "Internal Server Error"})
        }
};

//UPDATE
customerController.updateCustomer = async (req, res) => {
    try {
    //#1 solicitamo los nuevos datos
    let {
    name,
    lastName,
    birthdate,
    email,
    password,
    isVerified,
    loginAttemps,
    timeOut,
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
    const updates = { name, email };
    if (lastName !== undefined) updates.lastName = lastName;
    if (birthdate !== undefined) updates.birthdate = birthdate;
    if (isVerified !== undefined) updates.isVerified = isVerified;
    if (loginAttemps !== undefined) updates.loginAttemps = loginAttemps;
    if (timeOut !== undefined) updates.timeOut = timeOut;
    if (password !== undefined) updates.password = await bcryptjs.hash(password, 10);

    const customerUpdated = await customerModel.findByIdAndUpdate(
        req.params.id,
        updates,
        { new: true},
    );

    if(!customerUpdated){
        return res.status(404).json({message: "Customer not found"})
    }

    return res.status(200).json({message: "Customer Updated"})

    } catch (error) {
        console.log("error " + error);
        return res.status(500).json({ message: "Internal server error"});
    }
};

//Eliminar 

customerController.deleteCustomer = async (req, res ) => {
    try {
        const deletedCustomer = await customerModel.findByIdAndDelete(req.params.id);

        //Si no se elimina es por que no encontró el id
        if(!deletedCustomer){
            return res.status(404).json({message: "Customer not found"})
        }

        return res.status(200).json({message: "Customer deleted"})
    } catch (error) {
        console.log("error" + error);
        return res.status(500).json({message: "Internal Server Error"});
    }
};

export default customerController;