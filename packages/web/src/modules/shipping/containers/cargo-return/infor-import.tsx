import { useCreateImportWarehousesContext } from "core-modules";
import { observer } from "mobx-react";
import { useCallback, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { InforBill } from "src/modules/warehouse/components/create-import-warehouse/information-import/information-bill";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
import { PurposeImportRollBack } from "./purpose-import-rollback";
import { TypeOptionImport } from "./type-option-import";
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


export const InforImport = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { data } = useCreateImportWarehousesContext();
    const [clearErrorInfor, setClearErrorInfor] = useState(false)
    const [clearErrorPurPose, setCleartErrorPurpose] = useState(false)

    const setValidateInforCallback = useCallback((value) => {
        validateInfroCallBack = value;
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
        console.log(check1, "123213123123")
        let check3 = await checkChosePurpose()
        if (check1 && check3) {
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
            setCleartErrorPurpose(true)
        }
    }, [props.clearErrorCallBack])

    console.log(data, "data")

    return (
        <div className="w-full pt-[10px] px-3 pb-3">
            <div className="w-full flex flex-row pb-2">
                <div className="w-4/12 flex-none">
                    <InforBill checkValidateCallBack={setValidateInforCallback} clearErrorCallBack={clearErrorInfor} />
                </div>
                <div className="w-4/12 flex flex-col px-4">
                    <TypeOptionImport />
                </div>
                <div className="w-4/12 flex flex-col px-4">
                    <PurposeImportRollBack checkValidateCallBack={setValidatePurposeImport} clearErrorCallBack={clearErrorPurPose} />
                </div>
            </div>

            <button className="flex flex-row items-center pt-3 space-x-1">
                <span>{t("upload_import_file")}</span>
                <IconBase icon="add-outline" size={12} color={Colors.blue[400]} />
                <span className="text-lxs text-blue-400 underline">{t('upload')}</span>
            </button>
        </div>
    );
})