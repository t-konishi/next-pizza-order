import PizzaCard from "@/components/PizzaCard";
import { getPizzas } from "@/lib/api/pizzas";

export default async function PizzaListPage() {
  const pizzas = await getPizzas();

  return (
    <main className="mx-auto max-w-3xl p-8">
      <h1 className="mb-6 text-3xl font-bold">
        ピザメニュー
      </h1>

      {pizzas.length === 0 ? (
        <p>現在、販売中の商品はありません。</p>
      ) : (
        <div className="grid gap-4">
          {pizzas.map((pizza) => (
            <PizzaCard
              key={pizza.pizzaId}
              pizza={pizza}
            />
          ))}
        </div>
      )}
    </main>
  );
}