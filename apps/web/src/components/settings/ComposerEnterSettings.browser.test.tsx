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

describe("browser Enter behavior", () => {
  it.each(["Mobile layout", "New line", "Send message"])(
    "saves %s across remount and resets to Auto",
    async (label) => {
      localStorage.clear();
      await using screen = await render(content());
      const selector = page.getByRole("combobox", { name: "Enter behavior", exact: true });
      await expect.element(selector).toHaveTextContent("Auto");
      await selector.click();
      await page.getByRole("option", { name: label, exact: true }).click();
      await expect.element(selector).toHaveTextContent(label);
      await screen.unmount();

      await using _restored = await render(content());
      await expect.element(selector).toHaveTextContent(label);
      await page
        .getByRole("button", { name: "Reset Enter behavior to default", exact: true })
        .click();
      await expect.element(selector).toHaveTextContent("Auto");
      await expect
        .element(page.getByRole("button", { name: "Reset Enter behavior to default", exact: true }))
        .not.toBeInTheDocument();
    },
  );
});
