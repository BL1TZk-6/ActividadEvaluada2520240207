import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors"
import specialtiesRoutes from "./src/routes/specialties.js"
import expedientsRoutes from "./src/routes/expedients.js"
import equipmentRoutes from "./src/routes/equipment.js"
import loginRoutes from "./src/routes/login.js"
import registerRoutes from "./src/routes/registerPatient.js"
import logoutRoutes from "./src/routes/logOut.js"
import patientRoutes from "./src/routes/patient.js"
import recoveryPasswordRoutes from "./src/routes/recoveryPasswordRoute.js"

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
app.use("/api/equipments", equipmentRoutes)
app.use("/api/login", loginRoutes)
app.use("/api/register", registerRoutes)
app.use("/api/logOut", logoutRoutes)
app.use("/api/patients", patientRoutes)
app.use("/api/recoveryPassword", recoveryPasswordRoutes)

export default app;