import { render, screen } from "@testing-library/react";
import { Input } from ".";

test("Input 컴포넌트에 값이 입력되지 않으면 X 버튼이 보이지 않아야 한다.", () => {
    render(<Input />);

    const input = screen.getByRole("textbox");
    const deleteButton = screen.queryByRole("button", { name: "입력값 지우기" });

    // 입력값이 비어있고
    expect(input).toHaveValue("");
    // X 버튼이 안보이는지 확인
    expect(deleteButton).not.toBeInTheDocument();
});

test("Input 컴포넌트에 입력값이 있을 때 X 버튼이 보이는지 확인한다.", () => {
    render(<Input defaultValue="입력값" />);

    const
})