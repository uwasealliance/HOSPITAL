import mongoose from "mongoose"

const departmentSchema = mongoose.Schema(
  {
    name: String,
    description: String
  },
  {
    timestamps: true
  }
)

export default mongoose.model("Department", departmentSchema)