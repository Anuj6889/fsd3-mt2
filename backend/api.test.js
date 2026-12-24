import test from "node:test";
import assert from "node:assert/strict";
import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server-core";
import connect from "./config/db.js";
import app from "./app.js";
test("MongoDB complaint lifecycle", async (t) => {
  const db = await MongoMemoryServer.create({ binary: { version: "7.0.24" } });
  t.after(async () => {
    await mongoose.disconnect();
    await db.stop();
  });
  await connect(db.getUri());
  const server = app.listen(0, "127.0.0.1");
  await new Promise((resolve) => server.once("listening", resolve));
  t.after(() => server.close());
  async function call(path = "", method = "GET", body, expected = 200) {
    const r = await fetch(
      "http://127.0.0.1:" +
        server.address().port +
        "/api/" +
        (path === "dashboard" ? path : "complaints" + path),
      {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      },
    );
    const data = await r.json();
    assert.equal(r.status, expected, JSON.stringify(data));
    return data;
  }
  const sample = {
    studentName: "Test Student",
    rollNumber: "CS-01",
    email: "test@example.org",
    category: "Library",
    location: "West wing",
    description: "Broken chair",
  };
  await call("", "POST", { ...sample, email: "bad" }, 400);
  const row = await call("", "POST", sample, 201);
  assert.equal(row.status, "Pending");
  assert.ok(row.createdAt && row.updatedAt);
  const id = "/" + row._id;
  assert.equal((await call(id)).description, sample.description);
  assert.equal(
    (await call("?rollNumber=cs&category=Library&status=Pending")).length,
    1,
  );
  assert.equal((await call("?category=Other")).length, 0);
  await call(id, "PUT", { status: "Closed" }, 400);
  await call(id, "PUT", { status: "In Progress" });
  assert.equal((await call("dashboard")).inProgress, 1);
  await call(id, "PUT", { status: "Resolved" });
  assert.deepEqual(await call("dashboard"), {
    total: 1,
    pending: 0,
    inProgress: 0,
    resolved: 1,
  });
  await call(id, "DELETE");
  await call(id, "GET", undefined, 404);
  assert.equal((await call()).length, 0);
});
