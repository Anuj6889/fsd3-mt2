import Complaint, { categories, statuses } from "../models/Complaint.js";
function fields(body, update = false) {
  const allowed = [
    "studentName",
    "rollNumber",
    "email",
    "category",
    "location",
    "description",
  ];
  if (update) allowed.push("status");
  if (
    !body ||
    !Object.keys(body).length ||
    Object.entries(body).some(
      ([k, v]) => !allowed.includes(k) || typeof v !== "string",
    )
  )
    throw Object.assign(new Error("Invalid complaint fields."), {
      status: 400,
    });
  return body;
}
export async function create(req, res) {
  res.status(201).json(await Complaint.create(fields(req.body)));
}
export async function list(req, res) {
  const { rollNumber, category, status } = req.query;
  const query = {};
  if (
    (category && !categories.includes(category)) ||
    (status && !statuses.includes(status)) ||
    (rollNumber &&
      (typeof rollNumber !== "string" || !/^[\w.-]{1,40}$/.test(rollNumber)))
  )
    return res.status(400).json({ error: "Invalid filter." });
  if (category) query.category = category;
  if (status) query.status = status;
  if (rollNumber)
    query.rollNumber = new RegExp(rollNumber.replaceAll(".", "\\."), "i");
  res.json(await Complaint.find(query).sort({ createdAt: -1 }));
}
export async function single(req, res) {
  const id = req.params.id;
  let row;
  if (req.method === "PUT")
    row = await Complaint.findByIdAndUpdate(
      id,
      { $set: fields(req.body, true) },
      { new: true, runValidators: true },
    );
  else if (req.method === "DELETE") row = await Complaint.findByIdAndDelete(id);
  else row = await Complaint.findById(id);
  if (!row) return res.status(404).json({ error: "Complaint not found." });
  res.json(row);
}
