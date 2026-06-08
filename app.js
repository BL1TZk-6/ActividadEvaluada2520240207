import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors"
import specialtiesRoutes from "./src/routes/specialties.js"
import expedientsRoutes from "./src/routes/expedients.js"
import equipmentRoutes from "./src/routes/equipment.js"
const app = express();

app.use(
    cors({
        origin:[
            "http://localhost:5173",
            "http://localhost:5174"
        ],
            credentials: true,
    }),
);

app.use(cookieParser());
app.use(express.json());

app.use("/api/specialties", specialtiesRoutes)
app.use("/api/expedients" , expedientsRoutes)
app.use("/api/equipmens", equipmentRoutes)

export default app;