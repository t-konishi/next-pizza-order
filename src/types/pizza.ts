export type PizzaCategory = "STANDARD" | "MEAT" | "CHEESE";

export type Pizza = {
  pizzaId: number;
  pizzaName: string;
  description: string | null;
  price: number;
  category: PizzaCategory;
};