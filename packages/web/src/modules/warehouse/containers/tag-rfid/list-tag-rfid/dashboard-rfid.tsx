import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";

export const DashboardRFID = observer(() => {
    const [t] = useTranslation("tag-rfid", { keyPrefix: "list" });
    return <div className="p-3 gap-x-2 w-full flex flex-row">
        <div className="w-1/3 h-[92px] space-y-1 border rounded justify-center items-center flex flex-col">
            <IconBase icon="rfidcardnotusing-outline" size={28} color={Colors.gray[500]} />
            <span className="text-gray-700">{t("unused")}</span>
            <span className="text-blue-600 text-lmd font-medium">{0} {t("tag")}</span>
        </div>
        <div className="w-1/3 h-[92px] space-y-1 border rounded justify-center items-center flex flex-col">
            <IconBase icon="rfidcard-outline" size={28} color={Colors.gray[500]} />
            <span className="text-gray-700">{t("using")}</span>
            <span className="text-orange-400 text-lmd font-medium">{0} {t("tag")}</span>
        </div>
        <div className="w-1/3 h-[92px] space-y-1 border rounded justify-center items-center flex flex-col">
            <IconBase icon="export-outline" size={28} color={Colors.gray[500]} />
            <span className="text-gray-700">{t("exported")}</span>
            <span className="text-purple-500 text-lmd font-medium">{0} {t("tag")}</span>
        </div>
    </div>
})