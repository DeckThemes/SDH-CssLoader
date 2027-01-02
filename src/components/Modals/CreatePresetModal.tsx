import { ConfirmModal, TextField } from "decky-frontend-lib";
import { useState } from "react";
import * as python from "../../python";
import { CssLoaderContextProvider, useCssLoaderState } from "../../state";
import { t } from "../../i18n";

export function CreatePresetModalRoot({ closeModal }: { closeModal: any }) {
  return (
    <>
      {/* @ts-ignore */}
      <CssLoaderContextProvider cssLoaderStateClass={python.globalState}>
        <CreatePresetModal closeModal={closeModal} />
      </CssLoaderContextProvider>
    </>
  );
}

function CreatePresetModal({ closeModal }: { closeModal: () => void }) {
  const { localThemeList, selectedPreset } = useCssLoaderState();
  const [presetName, setPresetName] = useState<string>("");
  const enabledNumber = localThemeList.filter((e) => e.enabled).length;

  return (
    <ConfirmModal
      strTitle={t("modal.createProfile.title")}
      strDescription={t("modal.createProfile.description", { count: enabledNumber })}
      strOKButtonText={t("common.create")}
      onCancel={closeModal}
      onOK={async () => {
        if (presetName.length === 0) {
          python.toast(t("toast.noProfileNameTitle"), t("toast.noProfileNameBody"));
          return;
        }
        // TODO: Potentially dont need 2 reloads here, not entirely sure
        await python.generatePreset(presetName);
        await python.reloadBackend();
        if (selectedPreset) {
          await python.setThemeState(selectedPreset?.name, false);
        }
        await python.setThemeState(presetName + ".profile", true);
        await python.getInstalledThemes();
        closeModal();
      }}
    >
      <div style={{ marginBottom: "20px" }} />
      <TextField
        label={t("modal.createProfile.nameLabel")}
        value={presetName}
        onChange={(e) => {
          setPresetName(e.target.value);
        }}
      />
    </ConfirmModal>
  );
}
