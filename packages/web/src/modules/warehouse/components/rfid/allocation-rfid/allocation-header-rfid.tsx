import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";

export const AllocationHeaderRFID = observer(() => {
    const [t] = useTranslation("tag-rfid", { keyPrefix: "allocation" });
    return <div className="h-12 px-3 flex flex-row items-center flex-none font-medium border-b text-llg">
        <span>{t("name")}</span>
    </div>
})