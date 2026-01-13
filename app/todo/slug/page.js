export default function TodoDetail({ params }) {
  return (
    <div style={{ padding: "40px" }}>
      <h2>Todo Detail</h2>
      <p>Slug: {params.slug}</p>
    </div>
  );
}
