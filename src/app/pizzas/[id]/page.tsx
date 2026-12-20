import Link from "next/link";
import { notFound } from "next/navigation";

import { getPizzaById } from "@/lib/api/pizzas";
import QuantitySelector from "@/components/QuantitySelector";

type PizzaDetailPageProps = {
  params: Promise<{ id: string }>;
};

export default async function PizzaDetailPage({
  params,
}: PizzaDetailPageProps) {
  const { id } = await params;
  const pizzaId = Number(id);

  if (
    !/^[1-9]\d*$/.test(id) ||
    !Number.isSafeInteger(pizzaId)
  ) {
    notFound();
  }

  const pizza = await getPizzaById(pizzaId);

  if (!pizza) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-3xl p-8">
      <h1 className="mb-6 text-3xl font-bold">
        ピザ商品詳細
      </h1>

      <div className="rounded-lg border p-6">
        <h2 className="text-2xl font-bold">
          {pizza.pizzaName}
        </h2>

        <p className="mt-4">
          商品ID：{pizza.pizzaId}
        </p>

        <p className="mt-2">
          カテゴリ：{pizza.category}
        </p>

        <p className="mt-2">
          {pizza.description ?? "商品説明なし"}
        </p>

        <p className="mt-4 text-xl font-bold">
          {pizza.price.toLocaleString("ja-JP")}円
        </p>
      </div>

      <div className="mt-6">
        <QuantitySelector unitPrice={pizza.price} />
      </div>

      <Link
        href="/pizzas"
        className="mt-6 inline-block text-blue-600 underline"
      >
        ピザメニューに戻る
      </Link>
    </main>
  );
}
