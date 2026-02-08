
export default function StatusBadge({ status }) {
  if (!status) return null;
  const s = String(status).toLowerCase();
  return (
    <span className={`status ${s}`} role="status">
      {status}
    </span>
  );
}
