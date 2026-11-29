import CarCard from "../components/CarCard";

type Car = {
  id: number;
  brand: string;
  model: string;
  price: number;
};

async function getCars(): Promise<Car[]> {
  const response = await fetch("http://localhost:3000/api/cars", {
    cache: "no-store",
  });
  return response.json();
}

export default async function Cars() {
  const cars = await getCars();

  return (
    <main style={{ padding: "40px", fontFamily: "Arial, sans-serif" }}>
      <h1>Автопарк</h1>
      {cars.map((car) => (
        <CarCard
          key={car.id}
          brand={car.brand}
          model={car.model}
          price={car.price}
        />
      ))}
    </main>
  );
}