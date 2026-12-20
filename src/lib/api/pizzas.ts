import "server-only";

import { ApiError, getJson } from "@/lib/api/http";
import type { Pizza } from "@/types/pizza";

export async function getPizzas(): Promise<Pizza[]> {
  return getJson<Pizza[]>("/api/v1/pizzas");
}

export async function getPizzaById(
  id: number,
): Promise<Pizza | null> {
  try {
    return await getJson<Pizza>(`/api/v1/pizzas/${id}`);
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) {
      return null;
    }

    throw error;
  }
}