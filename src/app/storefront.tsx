"use client";

import { useRef, useState } from "react";
import { ArrowLeft, Flower2, Minus, Plus, ShoppingBag, X } from "lucide-react";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import {
  categories,
  changeQuantity,
  formatNumber,
  MAX_QUANTITY,
  products,
  summarizeCart,
  type Cart,
  type Category,
} from "../lib/catalog";

const useCart = create<{
  items: Cart;
  update: (id: string, delta: 1 | -1) => void;
  clear: () => void;
}>()(
  persist(
    (set) => ({
      items: {},
      update: (id, delta) =>
        set(({ items }) => ({ items: changeQuantity(items, id, delta) })),
      clear: () => set({ items: {} }),
    }),
    {
      name: "tehrangol-cart-v1",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);

export default function Storefront() {
  const [category, setCategory] = useState<Category>("همه");
  const [notice, setNotice] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  const items = useCart((state) => state.items);
  const update = useCart((state) => state.update);
  const clear = useCart((state) => state.clear);
  const { total, count } = summarizeCart(items);
  const visible = products.filter(
    (product) => category === "همه" || product.category === category,
  );

  return (
    <>
      <a href="#main" className="skip">
        رفتن به محتوای اصلی
      </a>
      <header className="shell header">
        <a href="/" className="brand" aria-label="تهران‌گل، خانه">
          <span className="logo">
            <Flower2 size={24} />
          </span>{" "}
          تهران‌گل
        </a>
        <nav aria-label="منوی اصلی">
          <a href="#catalog">گل‌ها</a>
        </nav>
        <button
          className="cart-button"
          type="button"
          onClick={() => dialog.current?.showModal()}
        >
          <ShoppingBag size={18} /> سبد خرید{" "}
          <span className="count">{formatNumber(count)}</span>
        </button>
      </header>
      <main className="shell" id="main">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-content">
            <span className="eyebrow">
              <Flower2 size={16} /> گل برای هر مناسبت
            </span>
            <h1 id="hero-title">
              حرفی داری؟
              <br />
              <em>با گل بگو.</em>
            </h1>
            <p>
              برای تبریک، تشکر یا فقط به یاد کسی بودن، از میان دسته‌گل‌های
              تهران‌گل انتخاب کن.
            </p>
            <a href="#catalog" className="primary">
              دیدن گل‌ها <ArrowLeft size={18} />
            </a>
          </div>
          <div className="hero-art" aria-hidden="true" />
        </section>
        <p
          role="status"
          className={notice.startsWith("خرید") ? "notice visible" : "sr-only"}
        >
          {notice}
        </p>
        <section
          id="catalog"
          className="catalog"
          aria-labelledby="catalog-title"
        >
          <div className="section-head">
            <div>
              <p className="kicker">کاتالوگ نمایشی</p>
              <h2 id="catalog-title">دسته‌گل‌ها</h2>
            </div>
            <div className="filters" role="group" aria-label="دسته‌بندی گل‌ها">
              {categories.map((label) => (
                <button
                  type="button"
                  aria-pressed={category === label}
                  key={label}
                  onClick={() => setCategory(label)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
          <div className="grid">
            {visible.map((product) => (
              <article className="card" key={product.id}>
                <div
                  className="product-art"
                  style={{ backgroundImage: `url('${product.image}')` }}
                />
                <div className="card-body">
                  <span className="tag">{product.category}</span>
                  <h3>{product.title}</h3>
                  <p>{product.description}</p>
                  <div className="card-foot">
                    <strong>
                      {formatNumber(product.price)} <small>تومان</small>
                    </strong>
                    <button
                      className="icon add"
                      type="button"
                      aria-label={`افزودن ${product.title} به سبد`}
                      disabled={(items[product.id] ?? 0) >= MAX_QUANTITY}
                      onClick={() => {
                        setNotice(`${product.title} به سبد اضافه شد.`);
                        update(product.id, 1);
                      }}
                    >
                      <Plus size={20} />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
      <footer className="shell footer">
        <strong>تهران‌گل</strong>
        <span>نسخهٔ نمایشی؛ سفارش، پرداخت و ارسال واقعی فعال نیست.</span>
      </footer>
      <dialog ref={dialog} aria-labelledby="cart-title">
        <div className="dialog-head">
          <h2 id="cart-title">سبد خرید</h2>
          <button
            className="icon"
            type="button"
            aria-label="بستن سبد"
            onClick={() => dialog.current?.close()}
          >
            <X size={21} />
          </button>
        </div>
        {count === 0 ? (
          <p>سبد خرید خالی است.</p>
        ) : (
          <>
            <ul className="cart-list">
              {products
                .filter((product) => items[product.id] > 0)
                .map((product) => (
                  <li key={product.id}>
                    <div>
                      <strong>{product.title}</strong>
                      <br />
                      <small>
                        {formatNumber(product.price * items[product.id])} تومان
                      </small>
                    </div>
                    <div className="quantity">
                      <button
                        className="icon"
                        type="button"
                        aria-label={`افزایش تعداد ${product.title}`}
                        disabled={items[product.id] >= MAX_QUANTITY}
                        onClick={() => update(product.id, 1)}
                      >
                        <Plus size={17} />
                      </button>
                      <span>{formatNumber(items[product.id])}</span>
                      <button
                        className="icon"
                        type="button"
                        aria-label={`کاهش تعداد ${product.title}`}
                        onClick={() => update(product.id, -1)}
                      >
                        <Minus size={17} />
                      </button>
                    </div>
                  </li>
                ))}
            </ul>
            <p className="cart-total">
              جمع سبد <strong>{formatNumber(total)} تومان</strong>
            </p>
            <button
              className="primary checkout"
              type="button"
              onClick={() => {
                clear();
                dialog.current?.close();
                setNotice(
                  "خرید آزمایشی انجام شد. هیچ سفارش یا پرداختی ثبت نشد.",
                );
              }}
            >
              تکمیل خرید آزمایشی
            </button>
          </>
        )}
      </dialog>
    </>
  );
}
