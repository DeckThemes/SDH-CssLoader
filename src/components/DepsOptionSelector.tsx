import { DialogButton, Focusable } from "decky-frontend-lib";
import * as python from "../python";
import { t } from "../i18n";

export function DepsOptionSelector({
  themeName,
  closeModal = undefined,
}: {
  themeName: string;
  closeModal?: any;
}) {
  function enableTheme(enableDeps: boolean = true, enableDepValues: boolean = true) {
    python.resolve(python.setThemeState(themeName, true, enableDeps, enableDepValues), () => {
      python.getInstalledThemes();
      closeModal && closeModal();
    });
  }
  return (
    <Focusable style={{ display: "flex" }}>
      <DialogButton onClick={() => enableTheme(true, true)} style={{ margin: "0 10px" }}>
        <span>{t("modal.optionalDeps.enableWithConfig")}</span>
      </DialogButton>
      <DialogButton onClick={() => enableTheme(true, false)} style={{ margin: "0 10px" }}>
        <span>{t("modal.optionalDeps.enableWithoutConfig")}</span>
      </DialogButton>
      <DialogButton onClick={() => enableTheme(false, false)} style={{ margin: "0 10px" }}>
        <span>{t("modal.optionalDeps.enableOnlyThis")}</span>
      </DialogButton>
    </Focusable>
  );
}
