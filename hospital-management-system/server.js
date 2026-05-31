import express from "express"
import dotenv from "dotenv"
import cors from "cors"

import connectDB from "./db.js"

import authRoutes from "./routes/auth.js"
import patientRoutes from "./models/routes/patientRoutes.js"
import doctorRoutes from "./models/routes/doctorRoutes.js"
import appointmentRoutes from "./models/routes/appointmentRoutes.js"
import departmentRoutes from "./models/routes/departmentRoutes.js"
import userRoutes from "./models/routes/userRoutes.js"
import billRoutes from "./models/routes/billRoutes.js"

dotenv.config()

const app = express()

app.use(cors())
app.use(express.json())

connectDB()
app.use("/api/users/auth", authRoutes) // Updated to use userRoutes for authentication
app.use("/api/patients", patientRoutes)
app.use("/api/doctors", doctorRoutes)
app.use("/api/appointments", appointmentRoutes)
app.use("/api/department", departmentRoutes)
app.use("/api/users", userRoutes)
app.use("/api/bills", billRoutes)

const PORT = process.env.PORT || 3000

// const MONGO_URI = process.env.MONGO_URI;

app.listen(PORT, () => {
  console.log(`Server Running on Port ${PORT}`)
})