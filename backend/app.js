import express from "express";
import { fileURLToPath } from "node:url";
import complaints from "./routes/complaint.routes.js";
import dashboard from "./routes/dashboard.routes.js";
const app = express();
app.use(express.json({ limit: "32kb" }));
app.use("/api/complaints", complaints);
app.use("/api/dashboard", dashboard);
app.use(
  express.static(fileURLToPath(new URL("../frontend/dist/", import.meta.url))),
);
app.use((req, res) => res.status(404).json({ error: "Unknown route." }));
app.use((err, req, res, next) => {
  if (err.name === "ValidationError")
    return res
      .status(400)
      .json({
        error: "Check these fields: " + Object.keys(err.errors).join(", "),
      });
  if (err.name === "CastError" || err.status === 400)
    return res.status(400).json({ error: "Invalid fields, ID or JSON." });
  res
    .status(err.status === 413 ? 413 : 500)
    .json({ error: "Unable to process request." });
});
export default app;
