import { useRollbackRFIDContext } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { DatePickerAnt } from "web-components";
import { DropdownSelectWarehouse, SelectCreatorOrderWarehouseContainer } from "web-container";

export const RollbackInformationRFID = observer(() => {
    const [t] = useTranslation("tag-rfid", { keyPrefix: "rollback" });
    const { data } = useRollbackRFIDContext()

    return <div className="px-3 py-3 w-1/3 flex flex-col space-y-2">
        <div className="text-gray-900 flex flex-row space-x-1">
            <span className="w-[110px] flex-none text-right">{t("created_by")}:</span>
            <span>{data.created_by_name}</span>
        </div>
        <div className="text-gray-900 flex flex-row space-x-1">
            <span className="w-[110px] flex-none text-right">{t("created_at")}:</span>
            <span>{moment(data.created_at).format("DD/MM/YYYY")}</span>
        </div>
        <div className="text-gray-900 flex flex-row items-center space-x-1">
            <span className="w-[110px] flex-none text-right">{t("warehouse")}:</span>
            <DropdownSelectWarehouse
                disabled
                warehouseId={Number(data.warehouse?.id)}
                onSelect={(item) => {
                    data.warehouse = item;
                }}
            >
                <div>
                    <span>{data.warehouse?.name}</span>
                </div>
            </DropdownSelectWarehouse>
        </div>
        <div className="text-gray-900 flex flex-row space-x-1">
            <span className="w-[110px] flex-none text-right">{t("manager_warehouse")}:</span>
            <span>{data.storekeeper?.fullname}</span>
        </div>
        <div className="text-gray-900 flex flex-row space-x-1">
            <span className="w-[110px] flex-none text-right">{t("revoke_tag_by")}:</span>
            <SelectCreatorOrderWarehouseContainer
                warehouse_id={Number(data.warehouse?.id)}
                id={data.tag_revoke?.id}
                onSelect={(item) => { data.tag_revoke = item }}
                disabled={data.step !== 1}
            />
        </div>
        <div className="text-gray-900 flex flex-row space-x-1 items-center">
            <span className="w-[110px] flex-none text-right">{t("revoke_at")}:</span>
            <DatePickerAnt className="px-0" format={"DD/MM/YYYY"} clearIcon={false}
                onChange={(date) => { data.revoke_date = date?.format("YYYY-MM-DD") }}
                value={moment(data.revoke_date)}
                disabled={data.step !== 1}
            />
        </div>
    </div>
})