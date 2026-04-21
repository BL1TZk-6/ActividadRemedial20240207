import express from "express";
import ClientsController from "../controllers/ClientsController.js";

const router = express.Router();

router.route("/")
    .get(ClientsController.getClient);

router.route("/:id")
    .put(ClientsController.updateClient)
    .delete(ClientsController.deleteClient);

export default router;
