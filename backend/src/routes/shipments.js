import express from "express";
import shipmentController from "../controllers/shipmentController.js";

const router = express.Router();

router.route("/").get(shipmentController.getShipment).post(shipmentController.insertShipment);

router.route("/:id").put(shipmentController.updateShipment).delete(shipmentController.deleteShipment);

export default router;
