import Link from "next/link";

const pizzas = [
  { pizzaId: 1, pizzaName: "マルゲリータ", price: 1500 },
  { pizzaId: 2, pizzaName: "ペパロニ", price: 1800 },
  { pizzaId: 3, pizzaName: "シーフード", price: 2000 },
];

export default function PizzaListPage() {
  return (
    <main className="mx-auto max-w-3xl p-8">
      <h1 className="mb-6 text-3xl font-bold">
        ピザメニュー
      </h1>

      <div className="grid gap-4">
        {pizzas.map((pizza) => (
          <div
            key={pizza.pizzaId}
            className="rounded-lg border p-4"
          >
            <h2 className="text-xl font-bold">
              {pizza.pizzaName}
            </h2>

            <p className="mt-2">
              {pizza.price.toLocaleString("ja-JP")}円
            </p>

            <Link
              href={`/pizzas/${pizza.pizzaId}`}
              className="mt-3 inline-block text-blue-600 underline"
            >
              詳細を見る
            </Link>
          </div>
        ))}
      </div>

      <Link
        href="/"
        className="mt-6 inline-block text-blue-600 underline"
      >
        トップページに戻る
      </Link>
    </main>
  );
}
