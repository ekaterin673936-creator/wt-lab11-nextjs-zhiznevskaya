import { NextResponse } from "next/server";

const cars = [
  { id: 1, brand: "Toyota", model: "Camry", price: 5000 },
  { id: 2, brand: "BMW", model: "X5", price: 12000 },
  { id: 3, brand: "Volvo", model: "FH16", price: 18000 },
];

export async function GET() {
  return NextResponse.json(cars);
}