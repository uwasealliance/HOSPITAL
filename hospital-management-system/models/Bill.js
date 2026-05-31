import mongoose from "mongoose"

const billSchema = mongoose.Schema(
  {
    patientName: String,
    amount: Number,
    status: String
  },
  {
    timestamps: true
  }
)

export default mongoose.model("Bill", billSchema)