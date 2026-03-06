const { calculatePrice } = require("./discountCalculator");

describe("할인 계산기 테스트", () => {
    describe("가격별 할인율 적용 테스트", () => {
        test("구매 가격이 5만원 미만 구매 시 할인이 적용되지 않는지 테스트", () => {
            const price = 30000;
            const result = calculatePrice(price);

            expect(result).toBe(30000);
        });

        test("5만원 이상 구매 시 5% 할인이 적용되어야 함", () => {
            const price = 50000;
            const finalPrice = calculatePrice(price);
            expect(finalPrice).toBe(47500); // 50,000 * 0.95
        });

        test("10만원 이상 구매 시 10% 할인이 적용되어야 함", () => {
            const price = 100000;
            const finalPrice = calculatePrice(price);
            expect(finalPrice).toBe(90000); // 100,000 * 0.9
        });

        test("20만원 이상 구매 시 20% 할인이 적용되어야 함", () => {
            const price = 200000;
            const finalPrice = calculatePrice(price);
            expect(finalPrice).toBe(160000); // 200,000 * 0.8
        });
    });



    describe("최대 할인(50%) 제한 테스트", () => {
        test("최대 할인율이 50%를 초과하지 않도록 테스트", () => {
            const price = 100000; // 10% 할인
            const membership = "vip"; // 10% 추가 할인
            const coupon = {
                type: "percentage",
                amount: 50, // 50% 추가 할인
            };

            const finalPrice = calculatePrice(price, membership, coupon);
            expect(finalPrice).toBe(50000); // 최대 할인 적용 후 50,000
        });
    });
});