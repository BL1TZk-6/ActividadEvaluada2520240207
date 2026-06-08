import express from "express";
import expedientsController from "../controllers/expedientsController.js";

const router = express.Router();

router.route("/")
.get(expedientsController.getExpedients)
.post(expedientsController.insertExpedient)

router.route("/:id")
.put(expedientsController.updateExpedient)
.delete(expedientsController.deleteExpedient)

export default router;