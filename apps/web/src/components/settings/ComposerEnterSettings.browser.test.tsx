import { describe, expect, it } from "vite-plus/test";
import { page } from "vite-plus/test/browser";
import { StrictMode } from "react";
import { render } from "../../../test/render";

import "../../index.css";

import { ComposerEnterSettings } from "./ComposerEnterSettings";

const content = () => (
  <StrictMode>
    <ComposerEnterSettings />
  </StrictMode>
);

describe("browser Enter preferences", () => {
  it("saves both preferences, restores them after remount, and resets them independently", async () => {
    localStorage.clear();
    await using screen = await render(content());
    const action = page.getByRole("combobox", { name: "Enter action", exact: true });
    const method = page.getByRole("combobox", { name: "Automatic Enter method", exact: true });
    await expect.element(action).toHaveTextContent("Automatic");
    await expect.element(method).toHaveTextContent("Keyboard detection");
    await method.click();
    await page.getByRole("option", { name: "Mobile layout", exact: true }).click();
    await action.click();
    await page.getByRole("option", { name: "New line", exact: true }).click();
    await expect.element(method).not.toBeInTheDocument();
    await screen.unmount();

    await using _restored = await render(content());
    await expect.element(action).toHaveTextContent("New line");
    await expect.element(method).not.toBeInTheDocument();
    await page.getByRole("button", { name: "Reset Enter action to default", exact: true }).click();
    await expect.element(method).toHaveTextContent("Mobile layout");
    await page
      .getByRole("button", { name: "Reset automatic Enter method to default", exact: true })
      .click();
    await expect.element(method).toHaveTextContent("Keyboard detection");
    await expect
      .element(page.getByRole("button", { name: "Reset Enter action to default", exact: true }))
      .not.toBeInTheDocument();
  });
});
