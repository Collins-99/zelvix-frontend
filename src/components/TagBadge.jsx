export default function TagBadge({ tag, gold = false }) {
  if (!tag) return null;
  return (
    <span className={`pill${gold || tag === "Bestseller" ? " gold" : ""}`}>
      {tag}
    </span>
  );
}
