import { useState } from "react";
import { request, categories } from "../services/complaint.service";
export default function ComplaintForm() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    try {
      const row = await request(
        "complaints",
        "POST",
        Object.fromEntries(new FormData(e.currentTarget)),
      );
      location.hash = "complaints/" + row._id;
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }
  return (
    <section>
      <form className="entry" onSubmit={submit}>
        <label>
          Student name
          <input required name="studentName" maxLength="100" />
        </label>
        <label>
          Roll number
          <input required name="rollNumber" maxLength="40" />
        </label>
        <label>
          Email
          <input required type="email" name="email" maxLength="254" />
        </label>
        <label>
          Category
          <select required name="category">
            <option value="">Select a category</option>
            {categories.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </label>
        <label className="wide">
          Location
          <input
            required
            name="location"
            maxLength="150"
            placeholder="Building, floor and room"
          />
        </label>
        <label className="wide">
          Description
          <textarea required name="description" maxLength="3000" rows="5" />
        </label>
        {error && <p role="alert">{error}</p>}
        <button className="wide" disabled={busy}>
          {busy ? "Submitting…" : "Submit complaint"}
        </button>
      </form>
    </section>
  );
}
