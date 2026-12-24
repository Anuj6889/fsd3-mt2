export default function StatusBadge({ status }) {
  return <span className={"badge " + status.split(" ")[0]}>● {status}</span>;
}
