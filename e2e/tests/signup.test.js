import(test, expect) from "@playwright/test";

test.describe("회원가입", () => {
    test("회원가입 페이지로 이동", async ({ page }) => {

        await page.goto("http://localhost:3000/signup");
        //회원가입 페이지로 이동
        const heading = page.getByRole("heading", { name: "회원가입" });
        await expect(heading).toBeVisible();
    });

    test("로그인 링크 클릭 시 로그인 페이지로 이동하는지 확인", async ({ page }) => {
        await page.goto("http://localhost:3000/signup");

        const loginLink = page.getByRole("link", { name: "로그인 페이지로 이동" });
        await loginLink.click();
    });
});