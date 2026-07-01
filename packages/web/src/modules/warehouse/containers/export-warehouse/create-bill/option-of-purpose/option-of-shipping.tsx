import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { Controller, currencyFormat, currencyFormatToInt, useForm } from "core-common";
import { useCreateExportWarehousesContext } from "core-modules";
import { EXPORT_TYPE_OPTION, validateSelectShippingPartner } from "core-server";
import { observer } from "mobx-react";
import { useCallback, useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { InputEditing } from "web-components";
import { SelectCreatorShippingPartnerWarehouseContainer } from "web-container";


const resolver = classValidatorResolver(validateSelectShippingPartner)
interface Iprop {
    checkValidateCallBack?: (calback: () => Promise<boolean>) => void;
    clearErrorCallBack?: boolean;
}

export const OptionOfShipping = observer((props: Iprop) => {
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

    const onClear = useCallback(async () => {
        return clearError();
    }, [clearError]);

    const onCheck = useCallback(async () => {
        return await check();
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
            <span className="font-medium text-md mb-[6px]">{t("shipping_partner")}</span>
            <Controller
                errorFocus={1}
                control={control}
                name={"ship_by_vendor_info"}
                render={({ field: { onChange, onBlur, value } }) => {
                    return <SelectCreatorShippingPartnerWarehouseContainer
                        label={t('choose_shipping_partner') || ''}
                        placeholder={t('enter_shipping_partner_name') || ''}
                        onSelect={(vendor) => {
                            onChange(vendor);
                            data.packages = []
                        }}
                        value={value}
                        disabled={data?.step !== 1}
                    />
                }}
            />
            {errors.ship_by_vendor_info?.message && <span className=' font-normal text-lsm text-red-300'>{t(errors.ship_by_vendor_info?.message)}</span>}
            {data.option_type != EXPORT_TYPE_OPTION.SHIPPING && data!.ship_by_vendor_info &&
                <div className="flex flex-row space-x-2 mt-2 w-[250px]">
                    <span className="text-black flex-none font-medium">{t("transport_fee")}: </span>
                    <div className="flex flex-col space-y-1">
                        <Controller
                            errorFocus={1}
                            control={control}
                            name={"shipping_fee"}
                            render={({ field: { onChange, onBlur, value } }) => {
                                return <InputEditing
                                    onChange={(value) => {
                                        let price = changPrice(value)
                                        onChange(price)
                                    }}
                                    value={currencyFormat((value))}
                                    ref={refInputPrice}
                                    active
                                    className="text-right"
                                    disabled={data?.step !== 1}
                                />
                            }}
                        />
                        {errors.shipping_fee?.message && <span className=' font-normal text-lsm text-red-300'>{t(errors.shipping_fee?.message)}</span>}
                    </div>
                </div>
            }
            {data.option_type == EXPORT_TYPE_OPTION.SHIPPING && data!.ship_by_vendor_info &&
                <div className="flex flex-row space-x-2 mt-2 w-[250px]">
                    <span className="text-black flex-none font-medium">{t("cod_from_receiver")}: </span>
                    <div className="flex flex-col space-y-1">
                        <Controller
                            errorFocus={1}
                            control={control}
                            name={"shipping_fee"}
                            render={({ field: { onChange, onBlur, value } }) => {
                                return <InputEditing
                                    onChange={(value) => {
                                        let price = changPrice(value)
                                        onChange(price)
                                    }}
                                    value={currencyFormat((value))}
                                    ref={refInputPrice}
                                    active
                                    className="text-right"
                                    disabled={data?.step !== 1}
                                />
                            }}
                        />
                        {errors.shipping_fee?.message && <span className=' font-normal text-lsm text-red-300'>{t(errors.shipping_fee?.message)}</span>}
                    </div>
                </div>
            }
        </div >
    )
})