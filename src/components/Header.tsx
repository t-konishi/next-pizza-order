import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-red-700 text-white">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-6 py-4">
        <Link href="/" className="text-xl font-bold">
          Next Pizza Order
        </Link>

        <nav className="flex gap-6">
          <Link href="/" className="hover:underline">
            ホーム
          </Link>

          <Link href="/pizzas" className="hover:underline">
            ピザメニュー
          </Link>
        </nav>
      </div>
    </header>
  );
}
