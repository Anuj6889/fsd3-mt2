import { useState } from "react";
import { request, statuses, useData } from "../services/complaint.service";
import StatusBadge from "../components/StatusBadge";
export default function ComplaintDetails({ id }) {
  const path = "complaints/" + encodeURIComponent(id);
  const { data, error } = useData(path);
  const [saved, set] = useState(null);
  const [busy, lock] = useState(false);
  const [message, show] = useState("");
  const c = saved || data;
  async function change(status) {
    if (!status && !confirm("Permanently delete this complaint?")) return;
    lock(true);
    try {
      const result = await request(
        path,
        status ? "PUT" : "DELETE",
        status ? { status } : undefined,
      );
      if (!status) location.hash = "complaints";
      else {
        set(result);
        show("Status saved.");
      }
    } catch (err) {
      show(err.message);
    } finally {
      lock(false);
    }
  }
  if (!c) return <p>{error || "Loading…"}</p>;
  return (
    <>
      <a href="#complaints">← All complaints</a>
      <div className="row">
        <h1>{c.category}</h1>
        <StatusBadge status={c.status} />
      </div>
      <section>
        <dl>
          {Object.entries({
            "Complaint ID": c._id,
            Student: c.studentName,
            "Roll number": c.rollNumber,
            Email: c.email,
            Location: c.location,
            Description: c.description,
            Submitted: new Date(c.createdAt).toLocaleString(),
            Updated: new Date(c.updatedAt).toLocaleString(),
          }).map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
        <form
          className="filters"
          onSubmit={(e) => {
            e.preventDefault();
            change(e.currentTarget.elements.status.value);
          }}
        >
          <select aria-label="Status" name="status" defaultValue={c.status}>
            {statuses.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
          <button disabled={busy}>Save status</button>
          <button
            disabled={busy}
            type="button"
            className="danger"
            onClick={() => change()}
          >
            Delete complaint
          </button>
        </form>
        <div role="status">{message}</div>
      </section>
    </>
  );
}
