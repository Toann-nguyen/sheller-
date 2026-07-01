import { useRollbackRFIDContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { CheckBox } from "web-components";

export const RollbackConfigRFID = observer(() => {
    const [t] = useTranslation("tag-rfid", { keyPrefix: "rollback" });
    const { data } = useRollbackRFIDContext()

    return <div className="px-3 py-3 w-1/3 flex flex-col space-y-2">
        <span className="font-medium">{t("config_tag")}:</span>
        <div className="flex flex-col space-y-1">
            <CheckBox label={t("barcode_in_rfid")!} size="xs" />
            <CheckBox label={t("lock_tag")!} size="xs" />
            <CheckBox label={t("change_password")!} size="xs" />
        </div>
    </div>
})