import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="wrap sec">
      <div className="empty fade-rise">
        <h3>Page not found</h3>
        <p>
          That link doesn&apos;t exist — it may have moved, or never existed.
        </p>
        <Link className="btn" to="/">
          Back to home
        </Link>
      </div>
    </div>
  );
}
