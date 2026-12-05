import { CheckIcon } from "lucide-react";
import { useGT } from "gt-react";

import { useComposerEnterBehavior } from "../../composerEnterBehavior";
import { Select, SelectItem, SelectPopup, SelectTrigger, SelectValue } from "../ui/select";
import { SettingResetButton, SettingsRow } from "./settingsLayout";
import { useSearchableSetting } from "./settingsSearch";

export function ComposerEnterSettings() {
  const gt = useGT();
  const setting = useSearchableSetting();
  const [enterBehavior, setEnterBehavior] = useComposerEnterBehavior();
  const options = [
    {
      value: "auto",
      label: gt`Auto`,
      description: gt`Detect an open software keyboard from keyboard geometry or viewport changes. Insert a new line when one is detected. Otherwise, use Send shortcut.`,
    },
    {
      value: "mobile-layout",
      label: gt`Mobile layout`,
      description: gt`Insert a new line in the mobile layout, including with a physical keyboard. Otherwise, use Send shortcut.`,
    },
    {
      value: "newline",
      label: gt`New line`,
      description: gt`Plain Enter always inserts a new line. Other send shortcuts stay unchanged.`,
    },
    {
      value: "send",
      label: gt`Send message`,
      description: gt`Plain Enter always sends a message, including when a software keyboard is open. Shift+Enter inserts a new line.`,
    },
  ] as const;

  return (
    <SettingsRow
      {...setting("composer-enter-behavior")}
      devicePreference
      status={gt`Saved in this browser.`}
      description={options.find((option) => option.value === enterBehavior)?.description}
      resetAction={
        enterBehavior !== "auto" ? (
          <SettingResetButton
            ariaLabel={gt`Reset Enter behavior to default`}
            onClick={() => setEnterBehavior("auto")}
          />
        ) : null
      }
      control={
        <Select
          value={enterBehavior}
          onValueChange={(value) => {
            const option = options.find((candidate) => candidate.value === value);
            if (option) setEnterBehavior(option.value);
          }}
        >
          <SelectTrigger
            size="sm"
            className="w-auto min-w-0 max-w-full"
            aria-label={gt`Enter behavior`}
          >
            <SelectValue>
              {options.find((option) => option.value === enterBehavior)?.label}
            </SelectValue>
          </SelectTrigger>
          <SelectPopup align="end" alignItemWithTrigger={false}>
            {options.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                <span className="flex items-center justify-between gap-4">
                  {option.label}
                  {enterBehavior === option.value && <CheckIcon aria-hidden="true" />}
                </span>
              </SelectItem>
            ))}
          </SelectPopup>
        </Select>
      }
    />
  );
}
