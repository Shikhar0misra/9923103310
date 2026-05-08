import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { logger } from "./middleware/logger";
import notificationRoutes from "./notificationRoutes"

dotenv.config();

const app= express();

app.use(cors());
app.use(express.json());

app.use(logger);
app.use("/notifications", notificationRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console,log(
        'Server running on http://localhost:${PORT}'
    );
});