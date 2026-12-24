import Complaint from "../models/Complaint.js";
export default async function dashboard(req, res) {
  const groups = await Complaint.aggregate([
    { $group: { _id: "$status", count: { $sum: 1 } } },
  ]);
  const count = (status) => groups.find((g) => g._id === status)?.count ?? 0;
  res.json({
    total: groups.reduce((n, g) => n + g.count, 0),
    pending: count("Pending"),
    inProgress: count("In Progress"),
    resolved: count("Resolved"),
  });
}
