import express, { Request, Response } from "express";
import cors from "cors";
import dotenv from "dotenv";
import swaggerUi from "swagger-ui-express";
import { swaggerSpec } from "./core/swagger";
import { requestLogger } from "./core/logger";
import authRoutes from "./modules/auth/auth.route";
import masterRoutes from "./modules/master/master.route";
import pegawaiRoutes from "./modules/hris/pegawai/pegawai.route";
import pekerjaanRoutes from "./modules/hris/pekerjaan/pekerjaan.route";

import igdRoutes from "./modules/register/igd/igd.route";

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(requestLogger);

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/master", masterRoutes);
app.use("/api/hris/pegawai", pegawaiRoutes);
app.use("/api/hris/pekerjaan", pekerjaanRoutes);
app.use("/api/register/igd", igdRoutes);

// Swagger Documentation route
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Health check
app.get("/", (req: Request, res: Response) => {
  res.send("Superapps Server API is running!");
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
  console.log(
    `Swagger documentation is available at http://localhost:${port}/api-docs`,
  );
});
