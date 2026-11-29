type CarCardProps = {
  brand: string;
  model: string;
  price: number;
};

export default function CarCard({ brand, model, price }: CarCardProps) {
  return (
    <article style={{ border: "1px solid #ccc", padding: "15px", margin: "10px 0", borderRadius: "8px" }}>
      <h2>{brand} {model}</h2>
      <p>Цена: {price} BYN/день</p>
    </article>
  );
}