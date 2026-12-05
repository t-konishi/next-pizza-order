import Link from "next/link";

type PizzaDetailPageProps = {
  params: Promise<{ id: string }>;
};

export default async function PizzaDetailPage({
  params,
}: PizzaDetailPageProps) {
  const { id } = await params;

  return (
    <main className="mx-auto max-w-3xl p-8">
      <h1 className="mb-6 text-3xl font-bold">
        ピザ商品詳細
      </h1>

      <div className="rounded-lg border p-6">
        <p className="text-xl">
          商品ID：{id}
        </p>

        <p className="mt-4 text-gray-500">
          商品情報の取得処理はPhase 7で実装します。
        </p>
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
