import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { login } from "./authApi";
import { LoginForm } from "./LoginForm";

vi.mock("./authApi");

const onLoggedIn = vi.fn();

async function submitForm(email: string, password: string) {
  const user = userEvent.setup();
  render(<LoginForm onLoggedIn={onLoggedIn} />);
  if (email) await user.type(screen.getByLabelText("Email"), email);
  if (password) await user.type(screen.getByLabelText("Password"), password);
  await user.click(screen.getByRole("button", { name: "Log in" }));
}

describe("LoginForm", () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it("asks for the email and password when they are empty", async () => {
    await submitForm("", "");

    expect(await screen.findByText("Enter your email")).toBeInTheDocument();
    expect(await screen.findByText("Enter your password")).toBeInTheDocument();
    expect(login).not.toHaveBeenCalled();
  });

  it("logs in with the entered values", async () => {
    await submitForm("name@example.com", "secret");

    await vi.waitFor(() => expect(onLoggedIn).toHaveBeenCalledOnce());
    expect(login).toHaveBeenCalledWith({
      email: "name@example.com",
      password: "secret",
    });
  });

  it("shows an error when the login fails", async () => {
    vi.mocked(login).mockRejectedValue(new Error("Wrong password"));
    await submitForm("name@example.com", "wrong");

    expect(await screen.findByRole("alert")).toHaveTextContent("Login failed");
    expect(onLoggedIn).not.toHaveBeenCalled();
  });
});
