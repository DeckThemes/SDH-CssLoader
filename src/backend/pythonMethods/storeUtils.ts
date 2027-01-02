import { server, toast } from "../../python";
import { t } from "../../i18n";

export async function booleanStoreRead(key: string) {
  const deckyRes = await server!.callPluginMethod<{ key: string }, string>("store_read", {
    key,
  });
  if (!deckyRes.success) {
    toast(t("toast.storeFetchError", { key }), deckyRes.result);
    return false;
  }
  return deckyRes.result === "1" || deckyRes.result === "true";
}

export async function booleanStoreWrite(key: string, value: boolean) {
  const deckyRes = await server!.callPluginMethod<{ key: string; val: string }>("store_write", {
    key,
    val: value ? "1" : "0",
  });
  if (!deckyRes.success) {
    toast(t("toast.storeSetError", { key }), deckyRes.result);
  }
}

export async function stringStoreRead(key: string) {
  const deckyRes = await server!.callPluginMethod<{ key: string }, string>("store_read", {
    key,
  });
  if (!deckyRes.success) {
    toast(t("toast.storeFetchError", { key }), deckyRes.result);
    return "";
  }
  return deckyRes.result;
}
export async function stringStoreWrite(key: string, value: string) {
  const deckyRes = await server!.callPluginMethod<{ key: string; val: string }>("store_write", {
    key,
    val: value,
  });
  if (!deckyRes.success) {
    toast(t("toast.storeSetError", { key }), deckyRes.result);
  }
}
