import { useState } from "react";
import { categories, statuses, useData } from "../services/complaint.service";
import ComplaintList from "../components/ComplaintList";
export default function Complaints() {
  const [query, set] = useState("");
  const result = useData("complaints?" + query);
  return (
    <>
      <h1>All complaints</h1>
      <form
        className="filters"
        onSubmit={(e) => {
          e.preventDefault();
          set(new URLSearchParams(new FormData(e.currentTarget)).toString());
        }}
        onReset={() => set("")}
      >
        <input
          name="rollNumber"
          aria-label="Roll number"
          placeholder="Search by roll number"
        />
        {Object.entries({ category: categories, status: statuses }).map(
          ([key, values]) => (
            <select aria-label={key} name={key} key={key}>
              <option value="">
                All {key === "status" ? "statuses" : "categories"}
              </option>
              {values.map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          ),
        )}
        <button>Apply</button>
        <button className="light" type="reset">
          Clear
        </button>
      </form>
      <ComplaintList {...result} />
    </>
  );
}
