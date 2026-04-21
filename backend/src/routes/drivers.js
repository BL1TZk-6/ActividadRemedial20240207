import express from "express";
import DriversController from "../controllers/DriversController.js";

const router = express.Router();

router.route("/")
    .get(DriversController.getDriver);

router.route("/:id")
    .put(DriversController.updateDriver)
    .delete(DriversController.deleteDriver);

export default router;
