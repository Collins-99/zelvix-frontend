import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="wrap sec">
      <div className="empty">
        <h3>Page not found</h3>
        <p>That link doesn't exist.</p>
        <Link className="btn" to="/">
          Back to home
        </Link>
      </div>
    </div>
  );
}
