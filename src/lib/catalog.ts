export const categories = ["همه", "عاشقانه", "تولد", "تبریک"] as const;
export type Category = (typeof categories)[number];

export type Product = {
  id: string;
  title: string;
  category: Exclude<Category, "همه">;
  description: string;
  price: number;
  image: string;
};

export const products: Product[] = [
  {
    id: "rose",
    title: "دسته‌گل غروبِ رز",
    category: "عاشقانه",
    description: "رزهای گرم و صورتی، با برگ‌های اکالیپتوس",
    price: 890_000,
    image: "/images/rose.svg",
  },
  {
    id: "tulip",
    title: "دسته‌گل صبحِ بهار",
    category: "تولد",
    description: "لاله‌های زرد و هلویی، برای شروعی شاد",
    price: 740_000,
    image: "/images/tulip.svg",
  },
  {
    id: "orchid",
    title: "دسته‌گل مهتاب",
    category: "تبریک",
    description: "ارکیده‌های روشن با برگ‌های سبز و ظریف",
    price: 1_190_000,
    image: "/images/orchid.svg",
  },
];

export type Cart = Record<string, number>;
export const MAX_QUANTITY = 20;

export function changeQuantity(cart: Cart, id: string, change: 1 | -1): Cart {
  if (!products.some((product) => product.id === id)) return cart;
  const next = { ...cart };
  const quantity = Math.max(
    0,
    Math.min(MAX_QUANTITY, (next[id] ?? 0) + change),
  );
  if (quantity === 0) delete next[id];
  else next[id] = quantity;
  return next;
}

export function summarizeCart(cart: Cart) {
  return products.reduce(
    (summary, product) => {
      const quantity = cart[product.id] ?? 0;
      return {
        count: summary.count + quantity,
        total: summary.total + quantity * product.price,
      };
    },
    { count: 0, total: 0 },
  );
}

export const formatNumber = new Intl.NumberFormat("fa-IR").format;
