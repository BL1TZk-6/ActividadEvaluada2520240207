import express from "express";
import registerPatientController from "../controllers/registerController.js";
import upload from "../utils/cloudinaryConfig.js";

const router = express.Router();

router.route("/")
.post(upload.single("profilePhoto"),registerPatientController.register);

router.route("/verifyCode")
.post(registerPatientController.verifyCode)

export default router;

