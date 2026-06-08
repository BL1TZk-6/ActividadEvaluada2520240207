import express from "express";
import medicalEquipmentController from "../controllers/medicalEquipmentController.js";
import upload from "../utils/cloudinaryConfig.js"

const router = express.Router();

router.route("/")
.get(medicalEquipmentController.getAllEquipment)
.post(upload.single("image"), medicalEquipmentController.insertEquipment)

router.route("/:id")
.put(upload.single("image"),medicalEquipmentController.updateEquipment)
.delete(medicalEquipmentController.deleteEquipment)

export default router;