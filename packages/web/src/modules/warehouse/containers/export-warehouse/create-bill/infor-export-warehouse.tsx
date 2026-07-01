import { Modal } from "antd";
import { INVENTORY_EXPORT_STATUS, REFERENCE_TYPE } from "core-model";
import { useCreateExportWarehousesContext } from "core-modules";
import { EXPORT_TYPE } from "core-server";
import { observer } from "mobx-react";
import { useCallback, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { ExportPurpose } from "src/modules/warehouse/components/export-warehouse/create-items/purpose-export";
import { Colors } from "web-assets";
import { CheckBox, IconBase } from 'web-components';
import { InformationpExport } from "./information-export";
import { OptionOfPurpose } from "./option-of-purpose/option-of-purpose";
const { confirm } = Modal;


interface IProps {
    checkValidateCallBack?: (calback: () => Promise<boolean>) => void;
    clearErrorCallBack?: boolean;
}

let validateInfor = async () => {
    return true;
}
let validateSelectExportPurpose = async () => {
    return true;
}
let validateOptionOfPurpose = async () => {
    return true;
}

export const InforExporttWarehouse = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { data } = useCreateExportWarehousesContext();

    const [clearErrorExportPurpose, setClearErrorExportPurpose] = useState<boolean>(false)
    const [clearErrorInfor, setClearErrorInfor] = useState<boolean>(false)
    const [clearErrorOptionPurposeFill, setClearErrorOptionPurposeFill] = useState<boolean>(false)

    const setValidateExportPurpose = useCallback((value) => {
        validateSelectExportPurpose = value;
    }, []);
    const setValidateInfor = useCallback((value) => {
        validateInfor = value;
    }, []);
    const setValidateOptionOFPurpose = useCallback((value) => {
        validateOptionOfPurpose = value;
    }, []);


    const checkChosePurpose = async () => {
        if (await validateSelectExportPurpose()) {
            setClearErrorExportPurpose(true)
            return true;
        }
        setClearErrorExportPurpose(false)
        return false;
    }

    const checkOptionOfPurposeComplete = async () => {
        if (await validateOptionOfPurpose()) {
            setClearErrorOptionPurposeFill(true)
            return true;
        }
        setClearErrorOptionPurposeFill(false)
        return false;
    }

    const checkFillInfor = async () => {
        if (await validateInfor()) {
            setClearErrorInfor(true)
            return true;
        }
        setClearErrorInfor(false)
        return false;
    }

    const onCheck = async () => {
        let check3 = await checkFillInfor();
        let check1 = await checkChosePurpose();
        let check2 = await checkOptionOfPurposeComplete();
        console.log(check1, "check1")
        console.log(check2, "check2")
        console.log(check3, "check3")
        if (check1 && check3 && check2) {
            return true;
        }
        return false;
    }

    useEffect(() => {
        if (props.checkValidateCallBack) {
            props.checkValidateCallBack(onCheck)
        }
        return () => {
            if (props.checkValidateCallBack) {
                props.checkValidateCallBack(async () => { return true })
            }
        }
    }, [props.checkValidateCallBack])

    useEffect(() => {
        if (props.clearErrorCallBack) {
            setClearErrorExportPurpose(true)
            setClearErrorInfor(true)
            setClearErrorOptionPurposeFill(true)
        }
    }, [props.clearErrorCallBack])

    const onToggleOnlyExport = () => {
        if (!data.onlyWithTransfer) {
            if (data.data_transfer?.find(x => x.type_temp == "other"))
                confirm({
                    title: t("you_sure"),
                    content: t("you_sure_info"),
                    onOk() {
                        data.onlyWithTransfer = !data.onlyWithTransfer
                        if (data.onlyWithTransfer) {
                            data.data_transfer = data.data_transfer?.filter(x => x.type_temp != "other");
                        }
                    },
                    onCancel() {
                        console.log('Cancel');
                    },
                });
            else
                data.onlyWithTransfer = true;
        }
        else {
            data.onlyWithTransfer = false;
        }
    }

    return (
        <div className="w-full flex flex-col relative">
            <div className="w-full min-h-[204px] justi flex flex-row py-2">
                {/* bill infomation */}
                <InformationpExport checkValidateCallBack={setValidateInfor} clearErrorCallBack={clearErrorInfor} />
                {/* Export purpose */}

                <div className="basis-1/3 flex flex-col px-4">
                    <span className="font-medium text-md mb-[6px]">{t("export_purpose")}</span>
                    <ExportPurpose checkValidateCallBack={setValidateExportPurpose} clearErrorCallBack={clearErrorExportPurpose} />
                </div>
                {/* render purpose infor */}
                <OptionOfPurpose checkValidateCallBack={setValidateOptionOFPurpose} clearErrorCallBack={clearErrorOptionPurposeFill} />
            </div>
            {data.type === EXPORT_TYPE.TRANSITION && data.reference_type?.includes(REFERENCE_TYPE.REFERENCE_TYPE_STOCK_TRANSFER_LIST) &&
                <div className="p-3">
                    <CheckBox label={t('only_export_transition')!}
                        size='xs'
                        disabled={data?.step !== INVENTORY_EXPORT_STATUS.STATUS_NEW}
                        checked={data.onlyWithTransfer}
                        onChange={onToggleOnlyExport}
                    />
                </div>
            }
            {/* click to upload export file */}
            {data.step == 2 && <div className="w-full flex items-center space-x-2 px-3 py-1.5 mt-2">
                <span className="text-lmd text-gray-900">{t("upload_export_file")}</span>
                <div className="space-x-1">
                    <IconBase icon="add-outline" size={"14px"} color={Colors.blue[400]} />
                    <span className="text-lxs text-blue-400">{t("upload")}</span>
                </div>
            </div>}
        </div >
    );
})