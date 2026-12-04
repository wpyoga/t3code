import * as Schema from "effect/Schema";
import { useLocalStorage } from "./hooks/useLocalStorage";

export const ComposerEnterAction = Schema.Literals(["auto", "newline", "send"]);
export type ComposerEnterAction = typeof ComposerEnterAction.Type;
export const ComposerEnterAutoMethod = Schema.Literals(["keyboard", "mobile-layout"]);
export type ComposerEnterAutoMethod = typeof ComposerEnterAutoMethod.Type;

export function useComposerEnterPreferences() {
  const [enterAction, setEnterAction] = useLocalStorage(
    "t3code:composer-enter-action",
    "auto" as ComposerEnterAction,
    ComposerEnterAction,
  );
  const [automaticMethod, setAutomaticMethod] = useLocalStorage(
    "t3code:composer-enter-auto-method",
    "keyboard" as ComposerEnterAutoMethod,
    ComposerEnterAutoMethod,
  );
  return { enterAction, setEnterAction, automaticMethod, setAutomaticMethod };
}
