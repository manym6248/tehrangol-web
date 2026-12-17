# تهران‌گل — tehrangol-web

نسخهٔ نمایشی فروشگاه گل با رابط فارسی و راست‌چین، کاتالوگ دسته‌بندی‌شده، قیمت به تومان و سبد خریدی که در همان مرورگر می‌ماند. تکمیل خرید فقط نمایشی است؛ هیچ سفارش، پرداخت یا اطلاعات مشتری ثبت نمی‌شود.

## اجرای محلی

پیش‌نیاز: Node.js 24 و pnpm 12.16.1. اگر pnpm را ندارید: `npm install --global pnpm@12.16.1`.

```bash
pnpm install
pnpm dev:demo
```

نشانی پیش‌فرض: <http://localhost:3000>. برای تغییر پورت می‌توانید متغیر محیطی `PORT` را تنظیم کنید. برای build تولید: `pnpm build` و سپس `pnpm start`.

## بررسی‌ها

```bash
pnpm typecheck
pnpm test
pnpm exec playwright install chromium
pnpm test:e2e
pnpm contract:generate
pnpm contract:check
pnpm format:check
```

`GET /api/products` کاتالوگ آزمایشی را برمی‌گرداند. قرارداد در `contracts/openapi.json` قرار دارد و تایپ‌ها با `pnpm contract:generate` در `src/lib/api.generated.ts` ساخته می‌شوند. در اجرای اول، پیش از `contract:check` تایپ‌ها را تولید کنید.

- تغییر محصولات و قیمت‌ها: `src/lib/catalog.ts`
- رابط فروشگاه: `src/app/storefront.tsx` و `src/app/globals.css`
- تصاویر محلی: `public/images/`
