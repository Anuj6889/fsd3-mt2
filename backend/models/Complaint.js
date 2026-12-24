import mongoose from "mongoose";
export const categories = [
  "Classroom",
  "Laboratory",
  "Library",
  "Washroom",
  "Electricity",
  "Internet",
  "Other",
];
export const statuses = ["Pending", "In Progress", "Resolved"];
const field = (maxlength) => ({
  type: String,
  required: true,
  trim: true,
  maxlength,
});
const schema = new mongoose.Schema(
  {
    studentName: { ...field(100), match: /\p{L}/u },
    rollNumber: { ...field(40), match: /^[\w.-]+$/ },
    email: {
      ...field(254),
      lowercase: true,
      match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    },
    category: { ...field(30), enum: categories },
    location: field(150),
    description: field(3000),
    status: { ...field(20), enum: statuses, default: "Pending" },
  },
  { timestamps: true, collection: "complaints", versionKey: false },
);
export default mongoose.model("Complaint", schema);
