import "dotenv/config";
import connect from "./config/db.js";
import app from "./app.js";

// Only print fixed labels. Driver messages can contain the connection URI.
function connectionIssue(error) {
  if (error.code === 18 || /bad auth|authentication failed/i.test(error.message)) {
    return "Atlas rejected the database login";
  }
  if (/querySrv|queryTxt|ENOTFOUND|EAI_AGAIN/i.test(error.message)) {
    return "MongoDB DNS lookup failed";
  }
  if (/ParseError|InvalidArgument/.test(error.name)) return "Invalid MongoDB URI";
  if (/certificate|TLS|SSL/i.test(error.message)) return "TLS connection failed";
  if (/ServerSelection|Timeout/.test(error.name)) return "Server selection timed out";
  return "Check database settings";
}

try {
  await connect(process.env.MONGODB_URI || "mongodb://127.0.0.1:27017");
  app.listen(
    process.env.PORT || 5000,
    process.env.RENDER ? "0.0.0.0" : "127.0.0.1",
    () => console.log("Campus service ready"),
  );
} catch (error) {
  console.error("Cannot connect to CampusComplaintDB:", connectionIssue(error));
  process.exit(1);
}
