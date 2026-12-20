import type { ReactNode } from "react";

export const dynamic = "force-dynamic";

export default function PizzaLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <section>
      <div className="bg-red-100 px-6 py-3 text-center text-red-800">
        ピザ商品情報
      </div>

      {children}
    </section>
  );
}