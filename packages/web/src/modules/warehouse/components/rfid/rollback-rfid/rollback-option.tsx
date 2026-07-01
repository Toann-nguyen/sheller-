import { useRollbackRFIDContext } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { DatePickerAnt } from "web-components";
import { SelectCreatorOrderWarehouseContainer } from "web-container";

export const RollbackOptionRFID = observer(() => {
    const [t] = useTranslation("tag-rfid", { keyPrefix: "rollback" });
    const { data } = useRollbackRFIDContext()

    return <div className="px-3 py-3 w-1/3 flex flex-col space-y-2">
        <span className="font-medium">{t("inforollback")}:</span>
        <div>
            <div className="text-gray-900 flex flex-row space-x-1">
                <span className="w-[110px] flex-none text-right">{t("revoke_tag_by")}:</span>
                <SelectCreatorOrderWarehouseContainer
                    warehouse_id={Number(data.warehouse?.id)}
                    id={data.submitter?.id}
                    onSelect={(item) => { data.submitter = item }}
                    disabled={data.step !== 1}
                />
            </div>
            <div className="text-gray-900 flex flex-row space-x-1 items-center">
                <span className="w-[110px] flex-none text-right">{t("submitter_at")}:</span>
                <DatePickerAnt className="px-0" format={"DD/MM/YYYY"} clearIcon={false}
                    disabled={data.step !== 1}
                    minimumDate={moment()}
                    value={moment(data.submitter_date, "YYYY/MM/DD")}
                    onChange={(date) => { data.submitter_date = date?.format("YYYY/MM/DD") }}
                />
            </div>
            <div className="text-gray-900 flex flex-col space-y-1">
                <span className="w-[70px] flex-none text-right">{t("reason")}:</span>
                <textarea className="w-full h-20 border border-gray-300 rounded p-2"
                    onChange={(e) => { data.reason = e.target.value }}
                    value={data.reason}
                    disabled={data.step !== 1}
                />
            </div>
        </div>
    </div>
})