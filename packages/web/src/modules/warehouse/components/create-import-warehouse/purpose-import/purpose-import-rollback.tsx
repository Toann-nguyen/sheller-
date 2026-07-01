import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { Controller, useForm } from "core-common";
import { INVENTORY_IMPORT_STATUS, RETURN_OBJ_TYPE } from "core-model";
import { useCreateImportWarehousesContext } from "core-modules";
import { ValidateSelectReturnOjectType } from "core-server";
import { observer } from "mobx-react";
import { useCallback, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { RadioGroup, WapperFocus } from 'web-components';
import { ReturnByCustomer } from "./rollback-object-option/return_by_customer";
import { ReturnByEmployee } from "./rollback-object-option/return_by_employee";
import { ReturnByShippingVendor } from './rollback-object-option/return_by_shipping_vendor';


interface IProps {
    checkValidateCallBack?: (calback: () => Promise<boolean>) => void;
    clearErrorCallBack?: boolean;
}

let validateSlectShippingVendor: () => Promise<boolean>
let validateSelectStaff: () => Promise<boolean>
let validateSelectCustomer: () => Promise<boolean>

const resolver = classValidatorResolver(ValidateSelectReturnOjectType)

export const PurposeImportRollBack = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { data } = useCreateImportWarehousesContext();
    const [clearErrorShippingPartner, setClearShippingPartner] = useState(false)
    const [clearErrorStaff, setClearErrorStaff] = useState(false)
    const [clearErrorCustomer, setClearErrorCustomer] = useState(false)

    const setValidateSelectShippingVendor = useCallback((value) => {
        validateSlectShippingVendor = value
    }, [])
    const selectValidateSelectStaff = useCallback((value) => {
        validateSelectStaff = value
    }, [])
    const setValidateSelectCustomer = useCallback((value) => {
        validateSelectCustomer = value
    }, [])

    const checkSelectShippingPartner = async () => {
        if (await validateSlectShippingVendor()) {
            setClearShippingPartner(true)
            return true
        }
        setClearShippingPartner(false)
        return false
    }

    const checkSelectStaff = async () => {
        if (await validateSelectStaff()) {
            setClearErrorStaff(true)
            return true
        }
        setClearErrorStaff(false)
        return false
    }

    const checkSelectCustomer = async () => {
        if (await validateSelectCustomer()) {
            setClearErrorCustomer(true)
            return true
        }
        setClearErrorCustomer(false)
        return false
    }

    const dataPlace = [
        { value: 1, label: t('return_by_shipping_vendor') },
        { value: 2, label: t('employee') },
        { value: 3, label: t('customer') },
        { value: 4, label: t('other') },
    ]

    let {
        register,
        handleSubmit,
        control,
        reset,
        check,
        clearError,
        formState: { errors }
    } = useForm<ValidateSelectReturnOjectType>({
        defaultData: data,
        resolver,
        validateOnBlur: true,
        onDataStatus: (validated: boolean) => {
        }
    })

    const onClearState = () => {
        data.package_list = []
        data.order_list = []
        data.tramsport_code_list = []
        data.rollback_ref_export_list = []
    }

    const onClear = useCallback(async () => {
        return clearError();
    }, [clearError]);

    const onCheck = useCallback(async () => {
        let check1 = await check()
        let check2 = true
        if (data.return_object_type == RETURN_OBJ_TYPE.RETURN_OBJ_TYPE_SHIPPING_VENDOR) {
            check2 = await checkSelectShippingPartner()
        }
        if (data.return_object_type == RETURN_OBJ_TYPE.RETURN_OBJ_TYPE_EMPLOYEE) {
            check2 = await checkSelectStaff()
        }
        if (data.return_object_type == RETURN_OBJ_TYPE.RETURN_OBJ_TYPE_CUSTOMER) {
            check2 = await checkSelectCustomer()
        }
        if (check1 && check2) {
            return true
        } else {
            return false
        }
    }, [check]);

    useEffect(() => {
        if (props.checkValidateCallBack)
            props.checkValidateCallBack(onCheck);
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
        <div className="w-full flex flex-col">
            <span className='text-lmd font-medium text-black mb-[6px]'>{t('return_object')}:</span>
            <WapperFocus className='h-full flex' isFocus={errors.return_object_type?.errorFocus}>
                <Controller
                    errorFocus={8}
                    control={control}
                    name={"return_object_type"}
                    render={({ field: { onChange, onBlur, value } }) => {
                        return <RadioGroup data={dataPlace} primary
                            size="xs"
                            disabled={data?.step !== INVENTORY_IMPORT_STATUS.STATUS_NEW}
                            onChange={(value => {
                                onChange(value)
                                onClearState()
                            }
                            )}
                            value={value} />
                    }}
                />
            </WapperFocus>
            {errors.return_object_type?.message && <span className=' font-normal text-lsm text-red-300'>{t(errors.return_object_type?.message)}</span>}

            {data.return_object_type == RETURN_OBJ_TYPE.RETURN_OBJ_TYPE_SHIPPING_VENDOR &&
                <ReturnByShippingVendor checkValidateCallBack={setValidateSelectShippingVendor} clearErrorCallBack={clearErrorShippingPartner} />
            }
            {data.return_object_type == RETURN_OBJ_TYPE.RETURN_OBJ_TYPE_EMPLOYEE &&
                <ReturnByEmployee checkValidateCallBack={selectValidateSelectStaff} clearErrorCallBack={clearErrorStaff} />
            }
            {data.return_object_type == RETURN_OBJ_TYPE.RETURN_OBJ_TYPE_CUSTOMER &&
                <ReturnByCustomer checkValidateCallBack={setValidateSelectCustomer} clearErrorCallBack={clearErrorCustomer} />
            }
            {data.return_object_type == RETURN_OBJ_TYPE.RETURN_OBJ_TYPE_OTHER &&
                <div></div>
            }

        </div >
    );
})