import { CssLoaderContextProvider } from "../../state";
import * as python from "../../python";
import { ConfirmModal, ModalRoot } from "decky-frontend-lib";
import { t } from "../../i18n";

export function DeleteConfirmationModalRoot({
  themesToBeDeleted,
  closeModal,
  leaveDeleteMode,
}: {
  themesToBeDeleted: string[];
  closeModal?: any;
  leaveDeleteMode?: () => void;
}) {
  async function deleteThemes() {
    for (let i = 0; i < themesToBeDeleted.length; i++) {
      await python.deleteTheme(themesToBeDeleted[i]);
    }
    await python.getInstalledThemes();
    leaveDeleteMode && leaveDeleteMode();
    closeModal();
  }

  return (
    <ConfirmModal
      strTitle={t("themeSettings.deleteThemes")}
      onCancel={closeModal}
      onEscKeypress={closeModal}
      onOK={deleteThemes}
    >
      {/* @ts-ignore */}
      <CssLoaderContextProvider cssLoaderStateClass={python.globalState}>
        <DeleteConfirmationModal {...{ themesToBeDeleted }} />
      </CssLoaderContextProvider>
    </ConfirmModal>
  );
}

function DeleteConfirmationModal({ themesToBeDeleted }: { themesToBeDeleted: string[] }) {
  return (
    <div>
      {themesToBeDeleted.length === 1
        ? t("modal.deleteConfirm.single")
        : t("modal.deleteConfirm.plural", { count: themesToBeDeleted.length })}
    </div>
  );
}
