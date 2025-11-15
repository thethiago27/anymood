import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import MySpace from ".";
import { useRouter } from "next/router";

jest.mock("next/router", () => ({
  useRouter: jest.fn(() => {
    return {
      locale: "en",
    };
  }),
}));

import * as Auth from "@/hooks/useAuth";

jest.mock("@/hooks/useAuth");

describe("My Space Page", () => {
  it("Should render the My Space Page", () => {
    jest.spyOn(Auth, "useAuth").mockReturnValue({
      user: {
        status: "authenticated",
        user: {
          photoURL: "https://example.com/avatar.png",
          displayName: "John Doe",
        },
      },
    } as any);
    render(<MySpace />);

    const container = screen.getByTestId("my-space");

    expect(container).toBeInTheDocument();
  });

  it("Should redirect to the home page if the user is not authenticated", () => {
    jest.spyOn(Auth, "useAuth").mockReturnValue({
      user: {
        status: "unauthenticated",
        user: {
          photoURL: "https://example.com/avatar.png",
          displayName: "John Doe",
        },
      },
    } as any);

    const push = jest.fn();
    (useRouter as jest.Mock).mockImplementation(() => ({
      push,
      locale: "en",
    }));

    render(<MySpace />);

    expect(push).toHaveBeenCalledWith("/");
  });
});
