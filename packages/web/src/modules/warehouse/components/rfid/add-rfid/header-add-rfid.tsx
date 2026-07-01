import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";

export const HeaderAddRFID = observer(() => {
    const [t] = useTranslation("tag-rfid", { keyPrefix: "add" });
    return <div className="h-12 px-3 flex flex-row items-center flex-none font-medium border-b text-llg">
        <span>{t("add_new")}</span>
    </div>
})