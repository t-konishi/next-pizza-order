import Link from "next/link";
import type { Pizza } from "@/types/pizza";

type PizzaCardProps = {
  pizza: Pizza;
};

export default function PizzaCard({
  pizza,
}: PizzaCardProps) {
  return (
    <div className="rounded-lg border p-4">
      <h2 className="text-xl font-bold">
        {pizza.pizzaName}
      </h2>

      <p className="mt-2 text-sm text-gray-500">
        {pizza.category}
      </p>

      <p className="mt-2">
        {pizza.description ?? "商品説明なし"}
      </p>

      <p className="mt-3 text-xl font-bold">
        {pizza.price.toLocaleString("ja-JP")}円
      </p>

      <Link
        href={`/pizzas/${pizza.pizzaId}`}
        className="mt-4 inline-block text-blue-600 underline"
      >
        商品詳細
      </Link>
    </div>
  );
}