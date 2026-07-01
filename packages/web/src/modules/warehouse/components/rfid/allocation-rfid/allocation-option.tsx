import { mdiCheckboxBlankCircleOutline, mdiCircleSlice8 } from "@mdi/js";
import { Icon } from "@mdi/react";
import { useAllocationRFIDContext } from "core-modules";
import { ActionCheckRFIDType, ActionScanRFIDType } from "core-server";
import { AllocationOption, AllocationRFIDStep } from "core/src/based/servers/params/allocation-rfid.param";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";

export const AllocationOptionRFID = observer(() => {
    const [t] = useTranslation("tag-rfid", { keyPrefix: "allocation" });
    const { data } = useAllocationRFIDContext();

    const onResetAction = () => {
        data.actionScan = ActionScanRFIDType.NEW;
        data.actionCheck = ActionCheckRFIDType.CHECK;
        data.checkProcess = false;
        data.isChecked = false;

    }

    return <div className="px-3 py-3 w-1/3 flex flex-col space-y-2">
        <span className="font-medium">{t("allocation_option")}:</span>
        <div className="flex flex-col space-y-2">
            <button className="flex flex-row items-center space-x-2 cursor-pointer"
                onClick={() => {
                    data.type = AllocationOption.RFID
                    data.dataTags = [];
                    onResetAction();
                }}
                disabled={data.step !== AllocationRFIDStep.ADD}
            >
                <Icon path={data.type !== AllocationOption.RFID ? mdiCheckboxBlankCircleOutline : mdiCircleSlice8} size={"14px"}
                    color={Colors.blue[600]}
                />
                <span>{t("option_rfid")}</span>
            </button>

            <button className="flex flex-row items-center space-x-2 cursor-pointer"
                onClick={() => {
                    data.type = AllocationOption.PRODUCT
                    data.dataTags = [];
                    onResetAction();
                }}
                disabled={data.step !== AllocationRFIDStep.ADD}
            >
                <Icon path={data.type !== AllocationOption.PRODUCT ? mdiCheckboxBlankCircleOutline : mdiCircleSlice8} size={"14px"}
                    color={Colors.blue[600]}
                />
                <span>{t("option_product")}</span>
            </button>
            {/* {data.type === AllocationOption.PRODUCT &&
                <div className="px-6 space-y-2 flex flex-col">
                    <button className="flex flex-row items-center space-x-2 cursor-pointer"
                        onClick={() => data.option_type = AllocationOptionType.SAME}
                        disabled
                    >
                        <Icon path={data.option_type !== AllocationOptionType.SAME ? mdiCheckboxBlankCircleOutline : mdiCircleSlice8} size={"14px"}
                            color={Colors.blue[600]}
                        />
                        <span>{t("option_product_same")}</span>
                    </button>
                    <button className="flex flex-row items-center space-x-2 cursor-pointer"
                        onClick={() => data.option_type = AllocationOptionType.CUSTOM}
                        disabled
                    >
                        <Icon path={data.option_type !== AllocationOptionType.CUSTOM ? mdiCheckboxBlankCircleOutline : mdiCircleSlice8} size={"14px"}
                            color={Colors.blue[600]}
                        />
                        <span>{t("option_custom")}</span>
                    </button>
                </div>
            } */}
        </div>
    </div>
})