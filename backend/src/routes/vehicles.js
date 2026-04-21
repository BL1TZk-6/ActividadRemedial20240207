import express from "express";
import vehicleController from "../controllers/vehiclesController.js";

const router = express.Router();

router.route("/").post(vehicleController.insertVehicle).get(vehicleController.getVehicle);

router.route("/:id").put(vehicleController.updateVehicle).delete(vehicleController.deleteVehicle);

export default router;