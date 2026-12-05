"use client";

import { useState } from "react";

type QuantitySelectorProps = {
  unitPrice: number;
};

export default function QuantitySelector({
  unitPrice,
}: QuantitySelectorProps) {
  const [quantity, setQuantity] = useState(1);

  const subtotal = unitPrice * quantity;

  return (
    <div className="rounded-lg border p-6">
      <h2 className="mb-4 text-xl font-bold">
        注文数量
      </h2>

      <div className="flex items-center justify-center gap-4">
        <button
          className="rounded border px-4 py-2 disabled:opacity-30"
          disabled={quantity <= 1}
          onClick={() => setQuantity((q) => Math.max(1, q - 1))}
        >
          -
        </button>

        <span className="text-2xl font-bold">
          {quantity}
        </span>

        <button
          className="rounded border px-4 py-2 disabled:opacity-30"
          disabled={quantity >= 99}
          onClick={() => setQuantity((q) => Math.min(99, q + 1))}
        >
          +
        </button>
      </div>

      <p className="mt-4">
        単価：{unitPrice.toLocaleString("ja-JP")}円
      </p>

      <p className="mt-2 text-xl font-bold">
        小計：{subtotal.toLocaleString("ja-JP")}円
      </p>
    </div>
  );
}
