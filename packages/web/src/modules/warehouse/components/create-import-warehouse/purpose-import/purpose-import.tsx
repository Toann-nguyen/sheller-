import { useCreateImportWarehousesContext } from "core-modules";
import { IMPORT_TYPE } from "core-server";
import { observer } from "mobx-react";
import { useCallback, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { PurposeImportDefault } from "./purpose-import-default";
import { PurposeImportRollBack } from "./purpose-import-rollback";

interface Iprops {
    checkValidateCallBack?: (calback: () => Promise<boolean>) => void;
    clearErrorCallBack?: boolean;
}

let validateChoseShippingAdress: () => Promise<boolean>
let validateChoseReturnType: () => Promise<boolean>

export const PurposeImport = observer((props: Iprops) => {
    const { data } = useCreateImportWarehousesContext();
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const [clearErrorShippngAdress, setClearErrorShippingAdress] = useState(false)
    const [clearErrorRetturnType, setClearErrorReturnType] = useState(false)
    const setValidateChoseShippingAdress = useCallback((value) => {
        validateChoseShippingAdress = value
    }, [])
    const setValidateChoseReturnType = useCallback((value) => {
        validateChoseReturnType = value
    }, [])
    const checkValidateShippingAAddress = async () => {
        if (await validateChoseShippingAdress()) {
            setClearErrorShippingAdress(true)
            return true
        }
        setClearErrorShippingAdress(false)
        return false
    }

    const checkValidateReturnType = async () => {
        if (await validateChoseReturnType()) {
            setClearErrorReturnType(true)
            return true
        }
        setClearErrorReturnType(false)
        return false
    }

    const checkAll = async () => {
        if (data.type == IMPORT_TYPE.IMPORT_PERIODICAL) {
            return await checkValidateShippingAAddress()
        }
        if (data.type == IMPORT_TYPE.IMPORT_ROLLBACK) {
            return await checkValidateReturnType()
        }
        return true
    }

    useEffect(() => {
        if (props.checkValidateCallBack) {
            props.checkValidateCallBack(checkAll)
        }
        return () => {
            if (props.checkValidateCallBack) {
                props.checkValidateCallBack(async () => { return true })
            }
        }
    }, [props.checkValidateCallBack])


    return <div className="">
        {data.type === IMPORT_TYPE.IMPORT_PERIODICAL &&
            <PurposeImportDefault checkValidateCallBack={setValidateChoseShippingAdress} clearErrorCallBack={clearErrorShippngAdress} />
        }
        {data.type === IMPORT_TYPE.IMPORT_ROLLBACK &&
            <PurposeImportRollBack checkValidateCallBack={setValidateChoseReturnType} clearErrorCallBack={clearErrorRetturnType} />
        }

    </div>
})