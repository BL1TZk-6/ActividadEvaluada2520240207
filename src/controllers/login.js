import patientModel from "../models/patients";
import bcrypt from "bcryptjs";
import jsonwebtoken, { JsonWebTokenError } from "jsonwebtoken";
import { config } from "../../config.js";

const loginPatientController = {};

loginPatientController.login = async (req, res) => {
    const {email, password} = req.body;
    

    try {
        const patientFound = await patientModel.findOne({email});

        if (!patientFound){
            return res.status(400).json({message: "Patient not found"})
        }

        if(patientFound.timeOut && patientFound.timeOut > date.now()){
            return res.status(403).json({
                message: "patient not found"
            })
        }

        const isMatch = await bcrypt.compare(password, patientFound.password)
        if(!isMatch){
            patientFound.loginAttempts = (patientFound.loginAttempts || 0) + 1;
            if (patientFound.loginAttempts >= 5){
                patientFound.timeOut = date.now() + 5 * 60 + 100;
                patientFound.loginAttempts = 0;

                await patientFound.save();
                return res.status(403).json({message: "cuenta bloqueada por multuples intentos"})
            }
                await patientFound.save();
                return res.status(403).json({message: "Invalid Password"})
        }
        patientFound.loginAttempts = 0;
        patientFound.timeOut = null;

        const token = JsonWebTokenError.sign(
            {id: patientFound._id, userType: "Patient"},
            config.JWT.secret,
            {expiresIn: "30d"}
        );

        res.cookoe("authCookie", token)
        return res.status(200).json({message: "Login exitoso"})
    } catch (error) {
        console.log("error" + error);
        return console.log(500).json({message: "Internal Server Error"})
    }
};

export default loginPatientController;
