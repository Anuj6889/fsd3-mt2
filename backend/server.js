import "dotenv/config";
import connect from "./config/db.js";
import app from "./app.js";
try {
  await connect(process.env.MONGODB_URI || "mongodb://127.0.0.1:27017");
  app.listen(
    process.env.PORT || 5000,
    process.env.RENDER ? "0.0.0.0" : "127.0.0.1",
    () => console.log("Campus service ready"),
  );
} catch {
  console.error(
    "Cannot connect to CampusComplaintDB. Check MongoDB and MONGODB_URI.",
  );
  process.exit(1);
}
