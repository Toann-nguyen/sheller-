import { useTranslation } from "react-i18next";

export const OverdueAndResultHeaderList = () => {
  const [t] = useTranslation("real_estate", { keyPrefix: "list" });
  return <div className="flex w-full bg-white flex-row h-[44px] flex-none border-b border-gray-100 items-center font-medium text-lmd text-gray-900">
    <div className="flex-none w-[10%] min-w-[107px] flex px-3">{t("status")}</div>
    <div className="flex-none w-[12%] min-w-[162px] px-3">{t("code_plan")}</div>
    <div className="flex-none w-[10%] min-w-[81px] px-3">{t("overdue")}</div>
    <div className="flex-none w-[10%] min-w-[108px] px-3">{t("expected")}</div>
    <div className="flex-none w-[10%] min-w-[108px] px-3">{t("reality")}</div>
    <div className="w-full min-w-[242px] px-3 flex">{t("project")}</div>
    <div className="w-[10%] min-w-[162px] px-3">{t("implementer")}</div>
    <div className="flex-none w-[120px] px-3"></div>
  </div>
}
