import { CheckIcon } from "lucide-react";
import { useGT } from "gt-react";

import { useComposerEnterPreferences } from "../../composerEnterPreferences";
import { Select, SelectItem, SelectPopup, SelectTrigger, SelectValue } from "../ui/select";
import { SettingResetButton, SettingsRow } from "./settingsLayout";
import { useSearchableSetting } from "./settingsSearch";

export function ComposerEnterSettings() {
  const gt = useGT();
  const setting = useSearchableSetting();
  const { enterAction, setEnterAction, automaticMethod, setAutomaticMethod } =
    useComposerEnterPreferences();
  const actions = [
    { value: "auto", label: gt`Automatic` },
    { value: "newline", label: gt`New line` },
    { value: "send", label: gt`Send message` },
  ] as const;
  const methods = [
    { value: "keyboard", label: gt`Keyboard detection` },
    { value: "mobile-layout", label: gt`Mobile layout` },
  ] as const;

  return (
    <>
      <SettingsRow
        {...setting("composer-enter-action")}
        devicePreference
        description={gt`Choose what plain Enter does in this browser. Automatic uses the selected detection method. Other send shortcuts stay unchanged.`}
        resetAction={
          enterAction !== "auto" ? (
            <SettingResetButton
              ariaLabel={gt`Reset Enter action to default`}
              onClick={() => setEnterAction("auto")}
            />
          ) : null
        }
        control={
          <Select
            value={enterAction}
            onValueChange={(value) => {
              const action = actions.find((option) => option.value === value);
              if (action) setEnterAction(action.value);
            }}
          >
            <SelectTrigger
              size="sm"
              className="w-auto min-w-0 max-w-full"
              aria-label={gt`Enter action`}
            >
              <SelectValue>
                {actions.find((option) => option.value === enterAction)?.label}
              </SelectValue>
            </SelectTrigger>
            <SelectPopup align="end" alignItemWithTrigger={false}>
              {actions.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  <span className="flex items-center justify-between gap-4">
                    {option.label}
                    {enterAction === option.value && <CheckIcon aria-hidden="true" />}
                  </span>
                </SelectItem>
              ))}
            </SelectPopup>
          </Select>
        }
      />
      {enterAction === "auto" ? (
        <SettingsRow
          {...setting("composer-enter-auto-method")}
          devicePreference
          description={
            automaticMethod === "keyboard"
              ? gt`Insert a new line when keyboard geometry or viewport changes indicate an open software keyboard. Otherwise, use Send shortcut.`
              : gt`Insert a new line in the mobile layout, including with a physical keyboard. Otherwise, use Send shortcut.`
          }
          resetAction={
            automaticMethod !== "keyboard" ? (
              <SettingResetButton
                ariaLabel={gt`Reset automatic Enter method to default`}
                onClick={() => setAutomaticMethod("keyboard")}
              />
            ) : null
          }
          control={
            <Select
              value={automaticMethod}
              onValueChange={(value) => {
                const method = methods.find((option) => option.value === value);
                if (method) setAutomaticMethod(method.value);
              }}
            >
              <SelectTrigger
                size="sm"
                className="w-auto min-w-0 max-w-full"
                aria-label={gt`Automatic Enter method`}
              >
                <SelectValue>
                  {methods.find((option) => option.value === automaticMethod)?.label}
                </SelectValue>
              </SelectTrigger>
              <SelectPopup align="end" alignItemWithTrigger={false}>
                {methods.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    <span className="flex items-center justify-between gap-4">
                      {option.label}
                      {automaticMethod === option.value && <CheckIcon aria-hidden="true" />}
                    </span>
                  </SelectItem>
                ))}
              </SelectPopup>
            </Select>
          }
        />
      ) : null}
    </>
  );
}
