import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { Controller, useForm } from "core-common";
import { INVENTORY_IMPORT_STATUS } from "core-model";
import { useCreateImportWarehousesContext } from "core-modules";
import { ValidateSelectCustomerObject } from "core-server";
import { observer } from "mobx-react";
import { useCallback, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { WapperFocus } from "web-components";
import { SelectCreatorCustomerWarehouseContainer } from "web-container";
import { ReferenceByOrder } from "./refernce-option-in-return-object/reference-by-order";

const resolver = classValidatorResolver(ValidateSelectCustomerObject)

interface Iprops {
    checkValidateCallBack?: (calback: () => Promise<boolean>) => void;
    clearErrorCallBack?: boolean;
}

let validateeChoseRefBill: () => Promise<boolean>

export const ReturnByCustomer = observer((props: Iprops) => {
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
    } = useForm<ValidateSelectCustomerObject>({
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
            <WapperFocus className='h-full flex' isFocus={errors.return_by_customer_info?.errorFocus}>
                <Controller
                    errorFocus={11}
                    control={control}
                    name={"return_by_customer_info"}
                    render={({ field: { onChange, onBlur, value } }) => {
                        return <SelectCreatorCustomerWarehouseContainer
                            label={t('select_customer') || ''}
                            placeholder={t('enter_customer_name') || ''}
                            onSelect={(user, type) => {
                                onChange(user);
                                data.order_list = []
                                data.customer_switch_type = type
                            }}
                            item={value}
                            disabled={data.step != INVENTORY_IMPORT_STATUS.STATUS_NEW}
                        />
                    }}
                />
            </WapperFocus>
            {errors.return_by_customer_info?.message && <span className=' font-normal text-lsm text-red-300'>{t(errors.return_by_customer_info?.message)}</span>}

            {data.return_by_customer_info &&
                <ReferenceByOrder checkValidateCallBack={setValidateChoseRefBill} clearErrorCallBack={clearErrorRefBill} />
            }
        </div>
    )
})