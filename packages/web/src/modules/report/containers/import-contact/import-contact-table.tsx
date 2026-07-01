import { useImportContactReportContext } from "core-modules";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { IconBase } from "web-components";

export const ImportContactTable = observer(() => {
    const { t, } = useTranslation("import-contact-report");
    const [closeModal, onCloseModal] = useState<boolean>(false)
    const { data } = useImportContactReportContext()


    return <div className="w-full">
        <div className="w-full flex  items-end space-x-2 text-end border-y py-1.5">
            <button className="w-[40px]" onClick={() => onCloseModal(true)}><IconBase icon={"settings-outline"} size={"13.3px"} /> </button>
            <span className="w-1/4 text-start">{t("date")} </span>
            <span className="w-1/4 text-start">{t("import_times")} </span>
            <span className="w-1/4 text-start">{t("contact_import_quantities")} </span>
            <span className="w-1/4 text-start">{t("contact_quantity_duplicate")} </span>

        </div>
        <div className="w-full flex  items-end space-x-2 text-end font-medium py-2  border-b-2 shadow-md">
            <button className="w-[40px]"> </button>
            <span className="w-1/4 text-start">{t("total")} </span>
            <span className="w-1/4 text-start">{data.getTotalImportTIme || 0} </span>
            <span className="w-1/4 text-start">{data.getTotalContactImport || 0} </span>
            <span className="w-1/4 text-start">{data.getTotalContacImportDuplication || 0} </span>

        </div>
        <div className="w-full h-[400px] overflow-y-auto">
            {data.getDataImportContactGroupByDatetime.map((item, index) =>
                <div key={index} className="w-full flex  items-end space-x-2 text-end  py-2  border-b-2">
                    <button className="w-[40px]"> </button>
                    <span className="w-1/4 text-start">{item.import_date} </span>
                    <span className="w-1/4 text-start">{item.lead_import_time} </span>
                    <span className="w-1/4 text-start">{item.lead_import_count} </span>
                    <span className="w-1/4 text-start">{item.lead_duplication_count} </span>
                </div>)}
        </div>
    </div>

})