import nodemailer from "nodemailer";
import crypto from "crypto";
import jsonwebtoken from "jsonwebtoken";
import bcryptjs from "bcryptjs";
import {config} from "../../config.js"
import PatientsModel from "../models/patients.js";

const registerPatientController = {};

registerPatientController.register = async (req, res) => {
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
        profilePhoto,
        public_id,
    } = req.body
    try {
        const existPatient = await PatientsModel.findOne ({email});
        if (existPatient){
            return res.status(400).json({message: "Patient already exists"})
        }
        const passwordHashed = await bcryptjs.hash(password, 10);
        const randomNumber = crypto.randomBytes(3).toString("hex")
        const token = jsonwebtoken.sign({
            randomNumber,
            name,
            lastName,
            email,
            password: passwordHashed,
            birthDate,
            phone,
            address,
            bloodType,
            phoneEmergencyContacts,
            profilePhoto,
            public_id,
            isVerified
        }, 
        config.JWT.secret,
        {expiresIn: "15m"}
    );
    res.cookie("kuki", token, {
        maxAge: 15 * 60 * 1000
    })

    const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: config.email.user_email,
            pass: config.email.user_password
        }
    })

    const mailOptions = {
        from: config.email.user_email,
        to: email,
        subject: "verificación de cuenta",
        text: "Para verificar tu cuenta utiliza este código: " + randomNumber + "expira en 15 minutos"
    }

    transporter.sendMail(mailOptions, (error, info) =>{
        console.log("error" + error)
        return res.status(500).json ({message: "email sent"})
    }) 
    } catch (error) {
        console.log("error" + error)
        return res.status(500).json ({message: "Internal Server Error"})
    }
};

registerPatientController.verifyCode = async (req, res) => {
    try { 
        const {verificationCodeRequest} = req.body
        const token = req.cookies.kuki
        const decoded = jsonwebtoken.verify(token, config.JWT.secret)

        const {
            randomNumber: storedCode,
            name,
            lastName,
            email,
            password: passwordHashed,
            birthDate,
            phone,
            address,
            bloodType,
            phoneEmergencyContacts,
            profilePhoto,
            public_id,
            isVerified
        } = decoded

        if (verificationCodeRequest !== storedCode){
            return res.status(400).json({message: "Invalid Code"})
        }

        const newPatient = new PatientsModel({
            randomNumber: storedCode,
            name,
            lastName,
            email,
            password: passwordHashed,
            birthDate,
            phone,
            address,
            bloodType,
            phoneEmergencyContacts,
            profilePhoto,
            public_id,
            isVerified: true
        });

        await newPatient.save()
        res.clearCookie("kuki")
        return res.status(200).json({message: "Patient Registered"})
    } catch (error) {
        console.log("error" + error)
        return res.status(500).json({message: "Internal Server Error"})
    }
};

export default registerPatientController;