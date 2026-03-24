import express, { Request, Response } from "express";
import cors from "cors";
import dotenv from "dotenv";
import swaggerUi from "swagger-ui-express";
import { authSpec, hrisSpec, masterSpec, sdmkSpec, registerSpec, pasienSpec, dokterSpec, combinedSpec } from "./core/swagger";
import { requestLogger } from "./core/logger";
import appRoutes from "./routes";

dotenv.config();

const app = express();
const port = process.env.PORT || 8000;


// Middleware
app.use(cors());
app.use(express.json());
app.use(requestLogger);

// Routes (Centralized via src/routes/index.ts)
app.use("/api", appRoutes);

// Swagger Documentation routes
app.use("/api-docs/auth", swaggerUi.serve, (req: any, res: any, next: any) => swaggerUi.setup(authSpec)(req, res, next));
app.use("/api-docs/hris", swaggerUi.serve, (req: any, res: any, next: any) => swaggerUi.setup(hrisSpec)(req, res, next));
app.use("/api-docs/master", swaggerUi.serve, (req: any, res: any, next: any) => swaggerUi.setup(masterSpec)(req, res, next));
app.use("/api-docs/sdmk", swaggerUi.serve, (req: any, res: any, next: any) => swaggerUi.setup(sdmkSpec)(req, res, next));
app.use("/api-docs/register", swaggerUi.serve, (req: any, res: any, next: any) => swaggerUi.setup(registerSpec)(req, res, next));
app.use("/api-docs/pasien", swaggerUi.serve, (req: any, res: any, next: any) => swaggerUi.setup(pasienSpec)(req, res, next));
app.use("/api-docs/dokter", swaggerUi.serve, (req: any, res: any, next: any) => swaggerUi.setup(dokterSpec)(req, res, next));
app.use("/api-docs", swaggerUi.serve, (req: any, res: any, next: any) => swaggerUi.setup(combinedSpec)(req, res, next));

// Health check
app.get("/", (req: Request, res: Response) => {
  res.send("Superapps Server API is running!");
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
  console.log(`Swagger documentation is available at http://localhost:${port}/api-docs`);
  console.log(`- Auth: http://localhost:${port}/api-docs/auth`);
  console.log(`- HRIS: http://localhost:${port}/api-docs/hris`);
  console.log(`- Master: http://localhost:${port}/api-docs/master`);
  console.log(`- SDMK: http://localhost:${port}/api-docs/sdmk`);
  console.log(`- Register: http://localhost:${port}/api-docs/register`);
  console.log(`- Pasien: http://localhost:${port}/api-docs/pasien`);
  console.log(`- Dokter: http://localhost:${port}/api-docs/dokter`);
});
