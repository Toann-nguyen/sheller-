import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { Controller, useForm } from "core-common";
import { useCreateImportWarehousesContext } from "core-modules";
import { ValidateSelectShippingVendorObject } from "core-server";
import { observer } from "mobx-react";
import { useCallback, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { WapperFocus } from "web-components";
import { SelectCreatorShippingPartnerWarehouseContainer } from "web-container";
import { ReferenceOptions } from "./refernce-option-in-return-object/reference_options";

interface Iprops {
    checkValidateCallBack?: (calback: () => Promise<boolean>) => void;
    clearErrorCallBack?: boolean;
}

let validateeChoseRefBill = async () => {
    return true
}

const resolver = classValidatorResolver(ValidateSelectShippingVendorObject)

export const ReturnByShippingVendor = observer((props: Iprops) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { data } = useCreateImportWarehousesContext()
    const [clearErrorRefBill, setClearErrorRefBill] = useState(false)
    const setValidateChoseRefBill = useCallback(async (value) => {
        validateeChoseRefBill = value
    }, [])

    const checkChoseRefBill = async () => {
        if (await validateeChoseRefBill()) {
            setClearErrorRefBill(true)
            return true
        }
        setClearErrorRefBill(false)
        return false
    }
    let {
        register,
        handleSubmit,
        control,
        reset,
        check,
        clearError,
        formState: { errors }
    } = useForm<ValidateSelectShippingVendorObject>({
        defaultData: data,
        resolver,
        validateOnBlur: true,
        onDataStatus: (validated: boolean) => {
        }
    })

    const onClear = useCallback(async () => {
        return clearError();
    }, [clearError]);

    const onCheck = useCallback(async () => {
        let check1 = await check();
        let check2 = await checkChoseRefBill()
        if (check1 && check2) {
            return true
        } else {
            return false
        }
    }, [check]);

    useEffect(() => {
        if (props.checkValidateCallBack) {
            props.checkValidateCallBack(onCheck);
        }
        return () => {
            if (props.checkValidateCallBack)
                props.checkValidateCallBack(async () => { return true });
        }
    }, [check])

    useEffect(() => {
        if (props.clearErrorCallBack) {
            onClear();
        }
    }, [props.clearErrorCallBack])

    return (
        <div className="w-full">
            <WapperFocus className='h-full flex' isFocus={errors.return_by_shipping_vendor_info?.errorFocus}>
                <Controller
                    errorFocus={9}
                    control={control}
                    name={"return_by_shipping_vendor_info"}
                    render={({ field: { onChange, onBlur, value } }) => {
                        return <SelectCreatorShippingPartnerWarehouseContainer
                            label={t('choose_shipping_partner') || ''}
                            placeholder={t('enter_shipping_partner_name') || ''}
                            onSelect={(vendor) => onChange(vendor)}
                            value={value}
                            disabled={data?.step !== 1}
                        />
                    }}
                />
            </WapperFocus>
            {errors.return_by_shipping_vendor_info?.message && <span className=' font-normal text-lsm text-red-300'>{t(errors.return_by_shipping_vendor_info?.message)}</span>}

            {data.return_by_shipping_vendor_info &&
                <ReferenceOptions checkValidateCallBack={setValidateChoseRefBill} clearErrorCallBack={clearErrorRefBill} />
            }
        </div>
    )
})