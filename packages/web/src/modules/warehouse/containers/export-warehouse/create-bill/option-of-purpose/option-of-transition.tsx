import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { Controller, currencyFormat, currencyFormatToInt, useForm } from "core-common";
import { INVENTORY_EXPORT_STATUS, SHIPPING_TYPE_EXPORT } from "core-model";
import { useCreateExportWarehousesContext } from "core-modules";
import { validateSelectShippingByStaff, validateSelectShippingPartner } from "core-server";
import { observer } from "mobx-react";
import { useCallback, useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { InputEditing, RadioGroup } from "web-components";
import { SelectCreatorOrderWarehouseContainer, SelectCreatorShippingPartnerWarehouseContainer } from "web-container";


interface Iprop {
    checkValidateCallBack?: (calback: () => Promise<boolean>) => void;
    clearErrorCallBack?: boolean;
}

const resolver = classValidatorResolver(validateSelectShippingPartner)
const resolverForSelectStaff = classValidatorResolver(validateSelectShippingByStaff)

export const OptionOfTransition = observer((props: Iprop) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { data } = useCreateExportWarehousesContext();
    const refInputPrice = useRef<any>();
    let {
        register,
        handleSubmit,
        control,
        reset,
        check,
        clearError,
        formState: { errors }
    } = useForm<validateSelectShippingPartner>({
        defaultData: data,
        resolver,
        validateOnBlur: true,
        onDataStatus: (validated: boolean) => {
        }
    })

    let {
        control: controllStaff,
        check: checkStaff,
        clearError: clearrStaffError,
        formState: { errors: errroStaff }
    } = useForm<validateSelectShippingByStaff>({
        defaultData: data,
        resolver: resolverForSelectStaff,
        validateOnBlur: true,
        onDataStatus: (validated: boolean) => {
        }
    })

    const onCheck = useCallback(async () => {
        if (data.shipping_type === SHIPPING_TYPE_EXPORT.SHIPPING_TYPE_SHIP_VENDOR) {
            return await check()
        }
        if (data.shipping_type === SHIPPING_TYPE_EXPORT.SHIPPING_TYPE_WAREHOUSE_USER) {
            return await checkStaff()
        }
        return false
    }, [check]);

    const onClear = useCallback(async () => {
        if (data.shipping_type === SHIPPING_TYPE_EXPORT.SHIPPING_TYPE_SHIP_VENDOR) {
            return clearError()
        }
        if (data.shipping_type === SHIPPING_TYPE_EXPORT.SHIPPING_TYPE_WAREHOUSE_USER) {
            return clearrStaffError()
        }
        return
    }, [clearError]);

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
        }
    }, [props.clearErrorCallBack])

    const dataTransition = [
        { value: SHIPPING_TYPE_EXPORT.SHIPPING_TYPE_SHIP_VENDOR, label: t('shipping_partner') },
        { value: SHIPPING_TYPE_EXPORT.SHIPPING_TYPE_WAREHOUSE_USER, label: t('user_warehouse') },
    ]

    const changPrice = (value) => {
        data.shipping_fee = value;
        if (data?.shipping_fee && !currencyFormat(data?.shipping_fee)) {
            data.shipping_fee = 0;
            setTimeout(() => {
                refInputPrice.current?.clearInput();
            }, 200)
        } else {
            data.shipping_fee = currencyFormatToInt(value);
        }
        return data.shipping_fee
    }

    return (
        <div className="w-full " >
            <span className="font-medium text-md mb-[6px]">{t("shipping_for")}:</span>
            <RadioGroup size="xs" data={dataTransition} value={data.shipping_type}
                primary
                disabled={data?.step !== INVENTORY_EXPORT_STATUS.STATUS_NEW}
                onChange={(value) => {
                    data.shipping_type = value
                }}
            />
            {data.shipping_type === SHIPPING_TYPE_EXPORT.SHIPPING_TYPE_SHIP_VENDOR &&
                <>
                    <Controller
                        errorFocus={1}
                        control={control}
                        name={"ship_by_vendor_info"}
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
                    {errors.ship_by_vendor_info?.message && <span className=' font-normal text-lsm text-red-300'>{t(errors.ship_by_vendor_info?.message)}</span>}

                    {data!.ship_by_vendor_info &&
                        <div className="flex flex-row space-x-2 mt-2 w-[250px]">
                            <span className="text-black flex-none font-medium">{t("transport_fee")}: </span>
                            <div className="flex flex-col space-y-1">
                                <Controller
                                    errorFocus={1}
                                    control={control}
                                    name={"shipping_fee"}
                                    render={({ field: { onChange, onBlur, value } }) => {
                                        return <InputEditing
                                            disabled={data?.step !== INVENTORY_EXPORT_STATUS.STATUS_NEW}
                                            onChange={(value) => {
                                                let price = changPrice(value)
                                                onChange(price)
                                            }}
                                            value={currencyFormat(value)}
                                            ref={refInputPrice}
                                            active
                                            className="text-right font-medium text-md text-black"
                                        />
                                    }}
                                />
                                {/* {errors.shipping_fee?.message && <span className=' font-normal text-lsm text-red-300'>{t(errors.shipping_fee?.message)}</span>} */}
                            </div>
                        </div>
                    }
                </>
            }
            {data.shipping_type === SHIPPING_TYPE_EXPORT.SHIPPING_TYPE_WAREHOUSE_USER &&
                <div className="flex flex-row">
                    <span className='w-[100px] flex-none font-normal text-md text-black'>{t('user_warehouse')}:</span>
                    <div className="flex flex-col">
                        <Controller
                            errorFocus={1}
                            control={controllStaff}
                            name={"ship_by_user_info"}
                            render={({ field: { onChange, onBlur, value } }) => {
                                return <SelectCreatorOrderWarehouseContainer
                                    label={t('user_warehouse') || ''}
                                    placeholder={t('user_warehouse') || ""}
                                    onSelect={(user) => onChange(user)}
                                    item={value}
                                    disabled={data?.step !== 1}
                                    warehouse_id={data.warehouse?.id}
                                />
                            }}
                        />
                        {errroStaff.ship_by_user_info?.message && <span className=' font-normal text-lsm text-red-300'>{t(errroStaff.ship_by_user_info?.message)}</span>}
                    </div>
                </div>
            }
        </div>
    )
})