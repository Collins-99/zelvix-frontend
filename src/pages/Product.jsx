import { useParams } from "react-router-dom";

export default function Product() {
  const { id } = useParams();
  return (
    <div className="wrap sec">
      <h1>Product</h1>
      <p>Product id: {id} — built in Layer 3.</p>
    </div>
  );
}
