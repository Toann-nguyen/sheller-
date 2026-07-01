import { useCreateControllingBillsContext } from "core-modules";
import { observer } from "mobx-react";
import { useCallback, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { InformationCheckSheet } from "src/modules/shipping/components/fee-and-cod-reconciliation/information-controlling-bill";
import { Colors } from "web-assets";
import { IconBase, Toast } from 'web-components';
import { ChoseShippingPartner } from "../../../components/fee-and-cod-reconciliation/chose-shipping-partner";
import { ModalUploadTemplateFile } from "../modal-upload-template-file/upload-template-file";
import { SelectReferenceHandOverBill } from "./choose-reference-handover-bill";

interface IProps {
    checkValidateCallBack?: (calback: () => Promise<boolean>) => void;
    clearErrorCallBack?: boolean;
}

let validateInfor = async () => {
    return true;
}
let validateOptionOfPurpose = async () => {
    return true;
}

export const InforControllingBill = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('shipping', { keyPrefix: 'fee_and_code_reconciliation' });
    const { data } = useCreateControllingBillsContext();
    const [clearErrorInfor, setClearErrorInfor] = useState<boolean>(false)
    const [clearErrorOptionPurposeFill, setClearErrorOptionPurposeFill] = useState<boolean>(false)
    const [isOpenModal, onOpenModal] = useState(false)

    const setValidateInfor = useCallback((value) => {
        validateInfor = value;
    }, []);
    const setValidateOptionOFPurpose = useCallback((value) => {
        validateOptionOfPurpose = value;
    }, []);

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
        let check2 = await checkOptionOfPurposeComplete();
        if (check3 && check2) {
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
            setClearErrorInfor(true)
            setClearErrorOptionPurposeFill(true)
        }
    }, [props.clearErrorCallBack])

    const handleUploadFile = () => {
        if (data.shipping_partner?.business_code) {
            onOpenModal(true)
        } else {
            Toast(t("error_select_shipping_partner"), "warning")
        }
    }


    return (
        <div className="w-full flex flex-col relative">
            <div className="w-full min-h-[204px] justi flex flex-row py-2">
                {/* bill infomation */}
                <InformationCheckSheet checkValidateCallBack={setValidateInfor} clearErrorCallBack={clearErrorInfor} />
                {/* render purpose infor */}
                <ChoseShippingPartner checkValidateCallBack={setValidateOptionOFPurpose} clearErrorCallBack={clearErrorOptionPurposeFill} />
                <SelectReferenceHandOverBill />
            </div>
            {/* click to upload export file */}
            <div className="w-full flex flex-col space-y-1.5 px-3 py-1.5 mt-2">
                <div className="flex flex-row space-x-2">
                    <span className="text-lmd text-gray-900">{t("upload_for_real_cargo_file")}:</span>
                    {data.reconcilation_files && data.reconcilation_files?.length == 0 && <button className="space-x-1 flex flex-row items-center cursor-pointer"
                        onClick={() => {
                            handleUploadFile()
                        }}
                        disabled={data.step == 1 ? false : true}
                    >
                        <IconBase icon="add-outline" size={"14px"} color={Colors.blue[400]} />
                        <span className="text-lxs text-blue-400">{t("upload")}</span>
                    </button>}
                    {data.reconcilation_files && data.reconcilation_files?.length > 0 && <button className="space-x-1 flex flex-row items-center cursor-pointer"
                        onClick={() => {
                            onOpenModal(true)
                        }}
                        disabled={data.step == 1 ? false : true}
                    >
                        <span className="text-lxs text-blue-400 underline">{t("select_other_file")}</span>
                    </button>}
                </div>
                <div className="flex flex-col space-y-1">
                    {data.reconcilation_files && data.reconcilation_files?.length > 0 && data.reconcilation_files.map((item, index) => (
                        <div key={index} className="" >
                            <li className="text-lmd text-blue-400">{item.filename}</li>
                        </div>
                    ))}
                </div>
            </div>
            <ModalUploadTemplateFile
                isOpenModal={isOpenModal}
                onCloseModal={onOpenModal}
            />
        </div >
    );
})