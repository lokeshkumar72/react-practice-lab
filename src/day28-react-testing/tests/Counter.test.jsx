import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Counter from "../components/Counter";

describe("Counter Component", () => {
  test("renders the initial count as zero", () => {
    render(<Counter />);
    expect(screen.getByTestId("count-value")).toHaveTextContent("0");
  });

  test("renders all counter buttons", () => {
    render(<Counter />);

    expect(screen.getByRole("button", { name: "Increment" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Decrement" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Reset" })).toBeInTheDocument();
  });

  test("increments the count when clicked", async () => {
    const user = userEvent.setup();
    render(<Counter />);

    await user.click(screen.getByRole("button", { name: "Increment" }));

    expect(screen.getByTestId("count-value")).toHaveTextContent("1");
  });

  test("decrements the count when clicked", async () => {
    const user = userEvent.setup();
    render(<Counter />);

    await user.click(screen.getByRole("button", { name: "Decrement" }));

    expect(screen.getByTestId("count-value")).toHaveTextContent("-1");
  });

  test("resets the count to zero", async () => {
    const user = userEvent.setup();
    render(<Counter />);

    await user.click(screen.getByRole("button", { name: "Increment" }));
    await user.click(screen.getByRole("button", { name: "Increment" }));
    await user.click(screen.getByRole("button", { name: "Reset" }));

    expect(screen.getByTestId("count-value")).toHaveTextContent("0");
  });
});
