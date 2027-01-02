import { DialogButton, Focusable, ConfirmModal } from "decky-frontend-lib";
import { Theme } from "../ThemeTypes";
import { setNavPatch } from "./NavPatch";
import { t } from "../i18n";
export function NavPatchInfoModalRoot({
  themeData,
  closeModal,
}: {
  themeData: Theme;
  closeModal?: any;
}) {
  function onButtonClick() {
    setNavPatch(true, true);
    closeModal();
  }
  return (
    <ConfirmModal
      strTitle={t("modal.navPatch.title")}
      onOK={onButtonClick}
      strCancelButtonText={t("modal.navPatch.cancel")}
      strOKButtonText={t("modal.navPatch.confirm")}
      onCancel={closeModal}
      onEscKeypress={closeModal}
    >
      <span style={{ marginBottom: "10px" }}>
        {t("modal.navPatch.description", { name: themeData.name })}
      </span>
    </ConfirmModal>
  );
}
