import { useDashboard } from "../services/dashboard.service";
import { useData } from "../services/complaint.service";
import ComplaintList from "../components/ComplaintList";
export default function Dashboard() {
  const { data, error } = useDashboard();
  const recent = useData("complaints");
  return (
    <>
      <label>FACILITY MANAGEMENT</label>
      <h1>Dashboard</h1>
      {error && <p role="alert">{error}</p>}
      <div className="stats">
        {Object.entries({
          total: "Total complaints",
          pending: "Pending",
          inProgress: "In Progress",
          resolved: "Resolved",
        }).map(([k, v]) => (
          <section key={k}>
            <i className={v.split(" ")[0]}>●</i> {v}
            <strong>{data?.[k] ?? "—"}</strong>
          </section>
        ))}
      </div>
      <div className="row">
        <h2>Recent complaints</h2>
        <a href="#complaints">View all →</a>
      </div>
      <ComplaintList error={recent.error} data={recent.data?.slice(0, 5)} />
    </>
  );
}
