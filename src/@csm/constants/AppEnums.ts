import messageVi from "@crema/services/localization/locales/vi_VN.json";
import { createIntl, createIntlCache } from "react-intl";

const cache = createIntlCache();
const intl = createIntl({ locale: "vi-VN", messages: messageVi }, cache);
export enum Status {
  active = "active",
  inactive = "inactive",
}

export const mapStatus = {
  [Status.active]: {
    text: intl.formatMessage({ id: "common.active" }),
    color: "#0A8A30",
  },
  [Status.inactive]: {
    text: intl.formatMessage({ id: "common.inactive" }),
    color: "#F35F4C",
  },
};
