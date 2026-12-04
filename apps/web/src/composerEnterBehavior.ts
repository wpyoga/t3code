import * as Schema from "effect/Schema";
import { useLocalStorage } from "./hooks/useLocalStorage";

export const ComposerEnterBehavior = Schema.Literals(["auto", "mobile-layout", "newline", "send"]);
export type ComposerEnterBehavior = typeof ComposerEnterBehavior.Type;

export function useComposerEnterBehavior() {
  return useLocalStorage(
    "t3code:composer-enter-behavior",
    "auto" as ComposerEnterBehavior,
    ComposerEnterBehavior,
  );
}
