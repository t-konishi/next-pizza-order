
export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6">
      <h1 className="text-4xl font-bold">
        Next Pizza Order
      </h1>

      <p className="text-lg">
        ピザ注文管理システム
      </p>

      <p className="text-gray-500">
        Next.js + Spring Boot + Oracle AI Database
      </p>

      <button className="rounded-lg bg-red-600 px-6 py-3 text-white">
        ピザメニュー
      </button>
    </main>
  );
}
