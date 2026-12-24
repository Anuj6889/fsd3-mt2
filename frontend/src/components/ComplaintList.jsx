import StatusBadge from "./StatusBadge";
export default function ComplaintList({ data, error }) {
  if (error) return <p role="alert">{error}</p>;
  if (!data) return <p>Loading complaints…</p>;
  if (!data.length) return <section>No complaints to display.</section>;
  return (
    <section className="list">
      {data.map((c) => (
        <a key={c._id} href={"#complaints/" + c._id}>
          <div>
            <b>{c.category}</b>
            <small>{c.location}</small>
          </div>
          <div>
            {c.studentName}
            <small>{c.rollNumber}</small>
          </div>
          <time>{new Date(c.createdAt).toLocaleDateString()}</time>
          <StatusBadge status={c.status} /> <b>›</b>
        </a>
      ))}
    </section>
  );
}
