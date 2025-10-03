export default async function ProductDetailsPage({ params }) {
  const { id } = await params;

  return (
    <div
      style={{
        border: "2px solid #000",
        padding: "20px",
        margin: "20px",
        borderRadius: "8px",
      }}
    >
      <h2>Product {id} details page — content coming soon!</h2>
    </div>
  );
}
