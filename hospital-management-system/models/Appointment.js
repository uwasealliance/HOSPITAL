import mongoose from "mongoose"

const appointmentSchema = mongoose.Schema(
  {
    patientName: String,
    doctorName: String,
    date: String,
    time: String,
    status: String
  },
  {
    timestamps: true
  }
)

export default mongoose.model("Appointment", appointmentSchema)