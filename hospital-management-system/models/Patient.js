import mongoose from "mongoose"

const patientSchema = new mongoose.Schema({
  fullname: String,
  age: Number,
  gender: String,
  phone: String,
  disease: String
})

const Patient = mongoose.model("Patient", patientSchema)

export default Patient