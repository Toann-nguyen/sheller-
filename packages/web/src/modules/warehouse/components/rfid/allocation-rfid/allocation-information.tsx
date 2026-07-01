import { useAllocationRFIDContext } from "core-modules";
import { AllocationRFIDStep } from "core/src/based/servers/params/allocation-rfid.param";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { DatePickerAnt } from "web-components";
import { DropdownSelectWarehouse, SelectCreatorOrderWarehouseContainer } from "web-container";

export const AllocationInformationRFID = observer(() => {
    const [t] = useTranslation("tag-rfid", { keyPrefix: "allocation" });
    const { data } = useAllocationRFIDContext()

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
                warehouseId={Number(data.warehouse?.id)}
                onSelect={(item) => {
                    data.warehouse = item;
                }}
                disabled={data.step !== AllocationRFIDStep.ADD}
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
            <span className="w-[110px] flex-none text-right">{t("export_tag_by")}:</span>
            <SelectCreatorOrderWarehouseContainer
                warehouse_id={Number(data.warehouse?.id)}
                onSelect={(item) => data.tag_recipient = item}
                id={data.tag_recipient?.id}
                disabled={data.step !== AllocationRFIDStep.ADD}
                isError={data.tag_recipient === undefined && data.isChecked}
            />
        </div>
        <div className="text-gray-900 flex flex-row space-x-1 items-center">
            <span className="w-[110px] flex-none text-right">{t("export_at")}:</span>
            <DatePickerAnt className="px-0" format={"DD/MM/YYYY"} clearIcon={false}
                onChange={() => data.tag_date = moment().format("YYYY-MM-DD")}
                value={moment(data.tag_date)}
                disabled={data.step !== AllocationRFIDStep.ADD}
            />
        </div>
        <div className="text-gray-900 flex flex-row space-x-1">
            <span className="w-[110px] flex-none text-right">{t("recipient_tag")}:</span>
            <SelectCreatorOrderWarehouseContainer
                warehouse_id={Number(data.warehouse?.id)}
                onSelect={(item) => data.tag_receiver = item}
                id={data.tag_receiver?.id}
                disabled={data.step !== AllocationRFIDStep.ADD}
                isError={data.tag_receiver === undefined && data.isChecked}

            />
        </div>
    </div>
})