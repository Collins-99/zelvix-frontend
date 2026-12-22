export default function ProductCardSkeleton() {
  return (
    <div className="pc-skel" aria-hidden="true">
      <div className="skeleton pc-media" />
      <div className="pc-body">
        <div className="skeleton" style={{ height: 10, width: "40%" }} />
        <div className="skeleton" style={{ height: 14, width: "85%" }} />
        <div className="skeleton" style={{ height: 14, width: "60%" }} />
        <div
          className="skeleton"
          style={{ height: 18, width: "45%", marginTop: 8 }}
        />
      </div>
    </div>
  );
}
