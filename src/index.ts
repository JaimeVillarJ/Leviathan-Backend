import express from 'express';
import cors from 'cors';
import cookieParser from "cookie-parser";
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(
  cors({
    origin: "http://localhost:5173",  // ❗ obligatorio, NO usar "*"
    credentials: true,                // ❗ permite cookies
  })
);
app.use(express.json());
app.use(cookieParser());

// Import routes
import usersRoutes from './routes/login/users';
import registerRoutes from './routes/register/register';
import checkAuthRouter from "./routes/login/checkAuth";
import twoFARouter from "./routes/login/twoFA";
import authenticatorRouter from "./routes/login/authenticator";
import sendemailRouter from "./routes/login/sendemail";
import dataTableRouter from "./routes/data/dataTable";
import sessionRouter from "./routes/roles/session";

// Use routes
app.use('/api/users', usersRoutes);
app.use('/api/register', registerRoutes);
app.use("/api/check-auth", checkAuthRouter);
app.use("/api/twofa", twoFARouter);
app.use("/api/authenticator", authenticatorRouter);
app.use("/api/sendemail", sendemailRouter);
app.use("/api/datatable", dataTableRouter);
app.use("/api/session", sessionRouter);


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Servidor backend corriendo en http://localhost:${PORT}`);
})