import Link from "next/link";

export default function ProductsPage() {
  const productIds = Array.from({ length: 10 }, (_, i) => i + 1);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Products Page</h1>
      <p>This is a placeholder for the products listing.</p>

      <ul>
        {productIds.map((id) => (
          <li key={id}>
            <Link href={`/products/${id}`}>Go to Product {id}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
