import Link from "next/link";
import QuantitySelector from "@/components/QuantitySelector";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 py-8">
      <h1 className="text-4xl font-bold">
        Next Pizza Order
      </h1>

      <p className="text-lg">
        ピザ注文管理システム
      </p>

      <p className="text-gray-500">
        Next.js + Spring Boot + Oracle AI Database
      </p>

      <Link
        href="/pizzas"
        className="rounded-lg bg-red-600 px-6 py-3 text-white"
      >
        ピザメニュー
      </Link>

      <QuantitySelector unitPrice={1500} />
    </main>
  );
}
