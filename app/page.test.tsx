import Home from "./page";
import { render, screen } from "@testing-library/react";

describe("메인 페이지 테스트", () => {
  test("API호출 테스트");
  render(<Home />);

  const loadingElement = screen.getByText("Loading...");
  expect(loadingElement).toBeInTheDocument();
});