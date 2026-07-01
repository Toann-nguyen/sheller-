import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";

interface IProps {
}

export const HeaderLevelKPIRevenue = observer(({ }: IProps) => {
    const [t] = useTranslation("kpi", { keyPrefix: "level_kpi" });
    return <div className="h-12 px-3 flex-none flex flex-row items-center font-medium text-llg">
        <span>{t("title")}</span>
    </div>
})