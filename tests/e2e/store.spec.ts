import { expect, test } from "@playwright/test";

const title = "دسته‌گل صبحِ بهار";

test("filters the catalog, remembers the basket, and completes a demo checkout", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  await page.getByRole("button", { name: "تولد", exact: true }).click();
  await expect(page.getByRole("article")).toHaveCount(1);
  await page.getByRole("button", { name: `افزودن ${title} به سبد` }).click();
  await page.reload();
  await page.getByRole("button", { name: /سبد خرید/ }).click();
  const basket = page.getByRole("dialog");
  await expect(basket.getByText(title)).toBeVisible();
  await basket.getByRole("button", { name: /افزایش تعداد/ }).click();
  await expect(basket.getByText("۱٬۴۸۰٬۰۰۰ تومان").last()).toBeVisible();
  await basket.getByRole("button", { name: "تکمیل خرید آزمایشی" }).click();
  await expect(page.getByRole("status")).toContainText(
    "هیچ سفارش یا پرداختی ثبت نشد",
  );
  await page.getByRole("button", { name: /سبد خرید/ }).click();
  await expect(basket.getByText("سبد خرید خالی است.")).toBeVisible();
});
