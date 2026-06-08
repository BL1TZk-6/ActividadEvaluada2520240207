import express from "express";
import specialtiesController from "../controllers/specialtyController.js";

const router = express.Router();

router.route("/")
.get(specialtiesController.getSpecialties)
.post(specialtiesController.insertSpecialty)

router.route("/:id")
.put(specialtiesController.updateSpecialty)
.delete(specialtiesController.deleteSpecialty)

export default router;