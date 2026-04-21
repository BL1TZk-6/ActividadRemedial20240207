import express from "express";
import routesController from "../controllers/routesController.js";

const router = express.Router();

router.route("/").get(routesController.getRoute).post(routesController.insertRoute);

router.route("/:id").put(routesController.updateRoute).delete(routesController.deleteRoute);

export default router;