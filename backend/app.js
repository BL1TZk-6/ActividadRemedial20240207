import express from "express";
import clientsRoutes from "./src/routes/clients.js"
import loginClient from "./src/routes/loginClient.js";
import driverRoutes from "./src/routes/drivers.js";
import loginDriver from "./src/routes/loginDriver.js";
import registerClient from "./src/routes/registerClient.js";
import registerDriver from "./src/routes/registerDriver.js";
import packageRoutes from "./src/routes/packages.js"
import vehicleRoutes from "./src/routes/vehicles.js";
import routeRoutes from "./src/routes/routess.js";
import shipmentRoutes from "./src/routes/shipments.js";
import cookieParser from "cookie-parser";


const app = express();

app.use(cookieParser());

app.use(express.json());

app.use("/api/clients", clientsRoutes);

app.use("/api/drivers", driverRoutes);

app.use("/api/registerClient", registerClient);

app.use("/api/registerDriver", registerDriver);

app.use("/api/loginClient", loginClient);

app.use("/api/loginDriver", loginDriver);

app.use("/api/package", packageRoutes);

app.use("/api/vehicle", vehicleRoutes);

app.use("/api/routes", routeRoutes);

app.use("/api/shipments", shipmentRoutes);

export default app;