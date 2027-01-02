import { ModalRoot } from "decky-frontend-lib";
import { DepsOptionSelector } from "./DepsOptionSelector";
import { Theme } from "../ThemeTypes";
import { t } from "../i18n";
export function OptionalDepsModalRoot({
  themeData,
  closeModal,
}: {
  themeData: Theme;
  closeModal?: any;
}) {
  return (
    <ModalRoot onCancel={closeModal} onEscKeypress={closeModal}>
      <OptionalDepsModal themeData={themeData} closeModal={closeModal} />
    </ModalRoot>
  );
}

export function OptionalDepsModal({
  themeData,
  closeModal,
}: {
  themeData: Theme;
  closeModal: any;
}) {
  return (
    <>
      <h1
        style={{
          marginBlockEnd: "10px",
          marginBlockStart: "0px",
          overflowX: "hidden",
          fontSize: "1.5em",
          whiteSpace: "nowrap",
        }}
      >
        {t("modal.optionalDeps.title", { name: themeData.name })}
      </h1>
      <span style={{ marginBottom: "10px" }}>
        {t("modal.optionalDeps.description1", { name: themeData.name })}
      </span>
      <span style={{ marginBottom: "10px" }}>
        {t("modal.optionalDeps.desc2Before")}
        <b>{t("modal.optionalDeps.enableWithoutConfig")}</b>
        {t("modal.optionalDeps.desc2Middle")}
        <b>{t("modal.optionalDeps.enableOnlyThis")}</b>
        {t("modal.optionalDeps.desc2After")}
      </span>

      <DepsOptionSelector themeName={themeData.name} closeModal={closeModal} />
    </>
  );
}
