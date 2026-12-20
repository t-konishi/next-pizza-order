"use client";

import Link from "next/link";

export default function PizzaError() {
  return (
    <main className="mx-auto max-w-3xl p-8">
      <h1 className="text-2xl font-bold text-red-600">
        商品情報を取得できませんでした
      </h1>

      <p className="mt-4">
        しばらくしてから再度お試しください。
      </p>

      <button
        onClick={() => window.location.reload()}
        className="mt-6 rounded-lg bg-red-600 px-4 py-2 text-white"
      >
        再読み込み
      </button>

      <Link
        href="/"
        className="mt-4 block text-blue-600 underline"
      >
        ホームに戻る
      </Link>
    </main>
  );
}