import { classValidatorResolver } from '@hookform/resolvers/class-validator';
import { mdiRadioboxBlank, mdiRadioboxMarked } from '@mdi/js';
import { Icon } from '@mdi/react';
import classNames from 'classnames';
import { Controller, useForm } from 'core-common';
import { REFERENCE_SUBTAB, SHIPPING_TYPE_EXPORT } from 'core-model';
import { useCreateExportWarehousesContext } from 'core-modules';
import { EXPORT_TYPE, EXPORT_TYPE_OPTION, ReferencePurposeObject } from 'core-server';
import { observer } from 'mobx-react';
import { useCallback, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { ExportForCustomer } from './export-options/export-for-customer';
import { ExportPackingOption } from './export-options/export-packing';
import { TransitionOption } from './export-options/export-transition';
interface IProps {
    checkValidateCallBack?: (calback: () => Promise<boolean>) => void;
    clearErrorCallBack?: boolean;
}
let VaidateSelectSubOption: () => Promise<boolean> = async () => {
    return true
}

const resolver = classValidatorResolver(ReferencePurposeObject)

export const ExportPurpose = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { data } = useCreateExportWarehousesContext()
    const [clearErrorOptionPacking, setClearErrorOptionPacking] = useState(false)

    const setValidateSelectSubOption = useCallback((value) => {
        VaidateSelectSubOption = value
    }, [])


    const checkValidateSelectOptionPacking = async () => {
        if (await VaidateSelectSubOption()) {
            setClearErrorOptionPacking(true)
            return true
        }
        setClearErrorOptionPacking(false)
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
    } = useForm<ReferencePurposeObject>({
        defaultData: data,
        resolver,
        validateOnBlur: true,
        onDataStatus: (validated: boolean) => {
        }
    })


    const onClear = useCallback(() => {
        return clearError()
    }, [clearError])

    const onCheck = useCallback(async () => {
        let check1 = await check();
        let check2 = true
        if (data.type == EXPORT_TYPE.PACKING || data.type == EXPORT_TYPE.TRANSITION) {
            check2 = await checkValidateSelectOptionPacking()
        }
        if (check1 && check2) {
            return true;
        } else {
            return false
        }
    }, [check]);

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
            onClear()
            setClearErrorOptionPacking(true)
        }
    }, [props.clearErrorCallBack])

    useEffect(() => {
        reset(data)
    }, [data])

    const handleClick = (value) => {
        data.orders = [];
        data.products = [];
        data.data_packing_bill = []
        data.data_request_packing = []
        data.reference_type = []
        data.orders_selected = []
        data.data_transfer = []
        data.packages = []
        data.option_type = undefined
        data.ship_by_user_info = undefined
        data.ship_by_vendor_info = undefined
        data.customer = undefined
        data.warehouse_import = undefined
        data.reference_subtab = undefined
        switch (value) {
            case EXPORT_TYPE.TRANSITION:
                data.reference_subtab = REFERENCE_SUBTAB.TRANSFER_REASON_TYPE_PRODUCT
                data.shipping_type = SHIPPING_TYPE_EXPORT.SHIPPING_TYPE_SHIP_VENDOR
                break;
            case EXPORT_TYPE.CUSTOMER:
                data.option_type = EXPORT_TYPE_OPTION.CUSTOMER
                break;
            case EXPORT_TYPE.PACKING:
                break;
            case EXPORT_TYPE.FIX_OTHER:
                break;
            default:
                break;
        }
    }

    const choseExportPurpose = [
        { value: EXPORT_TYPE.TRANSITION, label: t('warehouse_transition') },
        { value: EXPORT_TYPE.CUSTOMER, label: t('export_cargo_to_customer') },
        { value: EXPORT_TYPE.PACKING, label: t('export_for_packing') },
        { value: EXPORT_TYPE.FIX_OTHER, label: t('export_for_fix') },
        { value: EXPORT_TYPE.OTHER, label: t('other') },
    ]
    return (
        <div className={classNames(" group2 flex-col")}>
            {choseExportPurpose.map((item, index) =>
                <div key={index} className='flex flex-col justify-start items-start'>
                    <Controller
                        // errorFocus={2}
                        control={control}
                        name={"type"}
                        render={({ field: { onChange, onBlur, value } }) => {
                            return <button onClick={(e) => {
                                handleClick(item.value);
                                onChange(item.value)
                                e.stopPropagation();
                            }}
                                disabled={data.step != 1}
                                className="flex flex-row justify-start items-center space-x-2 mb-1"
                            >
                                {item.value != value ?
                                    <Icon path={mdiRadioboxBlank}
                                        size={"16px"} color={Colors.gray[800]}
                                    />
                                    :
                                    <Icon path={mdiRadioboxMarked}
                                        size={"16px"} color={Colors.blue[600]}
                                    />
                                }
                                <span className={item.value == value ? "text-black text-md" : "text-gray-900 text-md"}>{item.label}</span>
                            </button>
                        }}
                    />
                    <div className='w-full flex space-x-1 items-start flex-col'>
                        {item.value === EXPORT_TYPE.CUSTOMER && data.type === item.value &&
                            <ExportForCustomer />
                        }
                        {item.value === EXPORT_TYPE.TRANSITION && data.type === item.value &&
                            <TransitionOption checkValidateCallBack={setValidateSelectSubOption} />
                        }
                        {item.value === EXPORT_TYPE.PACKING && data.type === item.value &&
                            <ExportPackingOption checkValidateCallBack={setValidateSelectSubOption} clearErrorCallBack={clearErrorOptionPacking} />
                        }
                        {item.value === EXPORT_TYPE.FIX_OTHER && data.type === item.value &&
                            <div></div>
                        }
                    </div>
                </div>
            )}
            {errors.type?.message && <span className=' font-normal text-lsm text-red-300'>{t(errors.type?.message)}</span>}
        </div>
    )
})

