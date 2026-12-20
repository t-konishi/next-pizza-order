import Link from "next/link";

export default function PizzaNotFound() {
  return (
    <main className="mx-auto max-w-3xl p-8">
      <h1 className="text-2xl font-bold">
        商品が見つかりません
      </h1>

      <p className="mt-4">
        指定された商品は存在しないか、
        現在販売されていません。
      </p>

      <Link
        href="/pizzas"
        className="mt-6 inline-block text-blue-600 underline"
      >
        ピザメニューに戻る
      </Link>
    </main>
  );
}