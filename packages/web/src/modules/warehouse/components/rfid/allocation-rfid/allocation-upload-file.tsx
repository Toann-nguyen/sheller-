import { useAllocationRFIDContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { IconBase } from "web-components";

export const AllocationUploadFileRFID = observer(() => {
    const [t] = useTranslation("tag-rfid", { keyPrefix: "allocation" });
    const { data } = useAllocationRFIDContext()

    return <div className="px-3 py-3 flex flex-row space-x-1">

        <span>{t("upload_file_attachment")}:</span>
        <button className="text-blue-400">
            <IconBase icon="add-outline" size={"12px"} color={"currentColor"} />
            <span>{t("upload")}</span>
        </button>
    </div>
})