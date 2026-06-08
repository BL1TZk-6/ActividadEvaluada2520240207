import express from "express";
import patientController from "../controllers/patientsController.js";
import upload from "../utils/cloudinaryConfig.js";

const router = express.Router();

router.route("/")
.get(patientController.getPatient)

router.route("/:id")
.put(upload.single("profilePhoto"),patientController.updatePatient)
.delete(patientController.deletePatient)

export default router;

