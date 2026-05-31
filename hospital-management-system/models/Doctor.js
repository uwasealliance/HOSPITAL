import mongoose from "mongoose"

const doctorSchema = mongoose.Schema(
  {
    fullname: String,
    specialty: String,
    phone: String,
    department: String
  },
  {
    timestamps: true
  }
)

export default mongoose.model("Doctor", doctorSchema)