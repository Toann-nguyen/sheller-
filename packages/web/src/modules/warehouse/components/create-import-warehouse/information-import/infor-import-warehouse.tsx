import { Modal } from "antd";
import { IMPORT_REFERENCE_TYPE, INVENTORY_IMPORT_STATUS } from "core-model";
import { useCreateImportWarehousesContext } from "core-modules";
import { IMPORT_TYPE } from "core-server";
import { observer } from "mobx-react";
import { useCallback, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { CheckBox, IconBase } from "web-components";
import { PurposeImport } from "../purpose-import/purpose-import";
import { TypeOptionImport } from "../type-option-import/type-option-import";
import { InforBill } from "./information-bill";
const { confirm } = Modal
interface IProps {
    checkValidateCallBack?: (calback: () => Promise<boolean>) => void;
    clearErrorCallBack?: boolean;
}

let validatePurposeImport = async () => {
    return true
}
let validateInfroCallBack = async () => {
    return true
}
let validateTypeOption = async () => {
    return true
}

export const InforImportWarehouse = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { data } = useCreateImportWarehousesContext();
    const [clearErrorInfor, setClearErrorInfor] = useState(false)
    const [clearErrorTypeOpt, setClearErrorTypeOpt] = useState(false)
    const [clearErrorPurPose, setCleartErrorPurpose] = useState(false)

    const setValidateInforCallback = useCallback((value) => {
        validateInfroCallBack = value;
    }, []);
    const setValidateTypeOption = useCallback((value) => {
        validateTypeOption = value;
    }, []);
    const setValidatePurposeImport = useCallback((value) => {
        validatePurposeImport = value;
    }, []);

    const checkInfor = async () => {
        if (await validateInfroCallBack()) {
            // setClearErrorInfor(true)
            return true;
        }
        setClearErrorInfor(false)
        return false;
    }

    const checkChoseTypeOption = async () => {
        if (await validateTypeOption()) {
            // setClearErrorTypeOpt(true)
            return true;
        }
        setClearErrorTypeOpt(false)
        return false;
    }

    const checkChosePurpose = async () => {
        if (await validatePurposeImport()) {
            // setCleartErrorPurpose(true)
            return true;
        }
        setCleartErrorPurpose(false)
        return false;
    }

    const checkAll = async () => {
        let check1 = await checkInfor();
        let check2 = await checkChoseTypeOption();
        let check3 = await checkChosePurpose()
        if (check1 && check2 && check3) {
            return true
        }
        return false
    }

    useEffect(() => {
        if (props.checkValidateCallBack) {
            props.checkValidateCallBack(checkAll);
        }

        return () => {
            if (props.checkValidateCallBack)
                props.checkValidateCallBack(async () => { return true });
        }
    }, [props.checkValidateCallBack])


    useEffect(() => {
        if (props.clearErrorCallBack) {
            setClearErrorInfor(true)
            setClearErrorTypeOpt(true)
            setCleartErrorPurpose(true)
        }
    }, [props.clearErrorCallBack])



    const onTogglleOnlyWithProductInPackingBill = () => {
        if (!data.onlyWithRefPackingBill) {
            if (data.packing_bill_list?.find(x => x.type_temp == "other"))
                confirm({
                    title: t("you_sure"),
                    content: t("you_sure_info"),
                    onOk() {
                        data.onlyWithRefPackingBill = !data.onlyWithRefPackingBill
                        if (data.onlyWithRefPackingBill) {
                            data.packing_bill_list = data.packing_bill_list?.filter(x => x.type_temp != "other");
                        }
                    },
                    onCancel() {
                        console.log('Cancel');
                    },
                });
            else
                data.onlyWithRefPackingBill = true;
        }
        else {
            data.onlyWithRefPackingBill = false;
        }
    }
    const onTogglleOnlyWithProductInExportBill = () => {
        if (!data.onlyWithRefExportBill) {
            if (data.export_list?.find(x => x.type_temp == "other"))
                confirm({
                    title: t("you_sure"),
                    content: t("you_sure_info"),
                    onOk() {
                        data.onlyWithRefExportBill = !data.onlyWithRefExportBill
                        if (data.onlyWithRefExportBill) {
                            data.export_list = data.export_list?.filter(x => x.type_temp != "other");
                        }
                    },
                    onCancel() {
                        console.log('Cancel');
                    },
                });
            else
                data.onlyWithRefExportBill = true;
        }
        else {
            data.onlyWithRefExportBill = false;
        }
    }
    const onTogglleOnlyWithProductInOrderBill = () => {
        if (!data.onlyWithRefPurchaseOrderBill) {
            if (data.purchase_order_lists?.find(x => x.type_temp == "other"))
                confirm({
                    title: t("you_sure"),
                    content: t("you_sure_info"),
                    onOk() {
                        data.onlyWithRefPurchaseOrderBill = !data.onlyWithRefPurchaseOrderBill
                        if (data.onlyWithRefPurchaseOrderBill) {
                            data.purchase_order_lists = data.purchase_order_lists?.filter(x => x.type_temp != "other");
                        }
                    },
                    onCancel() {
                        console.log('Cancel');
                    },
                });
            else
                data.onlyWithRefPurchaseOrderBill = true;
        }
        else {
            data.onlyWithRefPurchaseOrderBill = false;
        }
    }

    return (
        <div className="w-full pt-[10px] px-3 pb-3">
            <div className="w-full flex flex-row pb-2">
                <div className="w-4/12 flex-none">
                    <InforBill checkValidateCallBack={setValidateInforCallback} clearErrorCallBack={clearErrorInfor} />
                </div>
                <div className="w-4/12 flex flex-col px-4">
                    <TypeOptionImport checkValidateCallBack={setValidateTypeOption} clearErrorCallBack={clearErrorTypeOpt} />
                </div>
                <div className="w-4/12 flex flex-col px-4">
                    <PurposeImport checkValidateCallBack={setValidatePurposeImport} clearErrorCallBack={clearErrorPurPose} />
                </div>
            </div>
            {data.type === IMPORT_TYPE.IMPORT_PERIODICAL &&
                data.reference_type?.includes(IMPORT_REFERENCE_TYPE.REFERENCE_TYPE_PURCHASE_ORDER_LIST) &&
                data.step === INVENTORY_IMPORT_STATUS.STATUS_NEW &&
                <div className="">
                    <CheckBox label={t('only_export_transition')!}
                        size="xs"
                        checked={data.onlyWithRefPurchaseOrderBill}
                        onChange={onTogglleOnlyWithProductInOrderBill}
                    />
                </div>
            }

            {data.type === IMPORT_TYPE.TRANSITION &&
                data.reference_type?.includes(IMPORT_REFERENCE_TYPE.REFERENCE_TYPE_EXPORT_LIST) &&
                data.step === INVENTORY_IMPORT_STATUS.STATUS_NEW &&
                <div className="">
                    <CheckBox label={t('only_export_transition')!}
                        size="xs"
                        checked={data.onlyWithRefExportBill}
                        onChange={onTogglleOnlyWithProductInExportBill}
                        primary

                    />
                </div>
            }

            {data.type === IMPORT_TYPE.IMPORT_PACK &&
                data.reference_type?.includes(IMPORT_REFERENCE_TYPE.REFERENCE_TYPE_PACKING_LIST) &&
                data.step === INVENTORY_IMPORT_STATUS.STATUS_NEW &&
                <div className="">
                    <CheckBox label={t('only_export_transition')!}
                        size="xs"
                        checked={data.onlyWithRefPackingBill}
                        onChange={onTogglleOnlyWithProductInPackingBill}
                        primary

                    />
                </div>
            }

            <button className="flex flex-row items-center pt-3 space-x-1">
                <span>{t("upload_import_file")}</span>
                <IconBase icon="add-outline" size={12} color={Colors.blue[400]} />
                <span className="text-lxs text-blue-400 underline">{t('upload')}</span>
            </button>
        </div>
    );
})