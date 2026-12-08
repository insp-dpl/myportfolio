const CLASSES = {
  Complete: "status status-complete",
  "In progress": "status status-progress",
  Planned: "status status-planned",
};

export default function StatusBadge({ status }) {
  return <span className={CLASSES[status] || "status"}>{status}</span>;
}