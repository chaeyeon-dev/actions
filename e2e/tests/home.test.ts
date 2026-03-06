import { test, expect } from "@playwright/test";

test("메인 페이지 테스트", async ({ page }) => {

    await page.goto("http://localhost:3000");

    const title = page.locator("h1");
    await expect(title).toBeVisible();
    await expect(title).toHaveText("게시글 목록");

});