// src/components/LoginForm/index.test.tsx

import { fireEvent, render, screen } from "@testing-library/react";
import { LoginForm } from ".";

// ... 생략

test("이메일 잘못 입력 시 '올바른 이메일 형식이 아닙니다.'라는 에러 메시지가 표시되는지 확인", () => {
  render(<LoginForm />);

  const emailInput = screen.getByLabelText("이메일");

  // 잘못된 이메일 입력
  fireEvent.change(emailInput, { target: { value: "invalid-email" } });

  // 에러 메시지 확인
  const errorMessage = screen.getByText("올바른 이메일 형식이 아닙니다.");
  expect(errorMessage).toBeInTheDocument();
});

test("비밀번호 6자 미만 입력 시 '비밀번호는 6자 이상이어야 합니다.'라는 에러 메시지가 표시되는지 확인", () => {
  render(<LoginForm />);

  const passwordInput = screen.getByLabelText("비밀번호");

  // 잘못된 비밀번호 입력
  fireEvent.change(passwordInput, { target: { value: "12345" } });

  // 에러 메시지 확인
  const errorMessage = screen.getByText("비밀번호는 6자 이상이어야 합니다.");
  expect(errorMessage).toBeInTheDocument();
});
