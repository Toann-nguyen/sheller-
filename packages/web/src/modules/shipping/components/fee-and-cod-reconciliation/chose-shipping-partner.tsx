import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { Controller, useForm } from "core-common";
import { useCreateControllingBillsContext } from "core-modules";
import { validateSelectShippingPartnerInControllingBill } from "core-server";
import { observer } from "mobx-react";
import { useCallback, useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { InputEditing } from "web-components";
import { SelectCreatorShippingPartnerWarehouseContainer } from "web-container";


const resolver = classValidatorResolver(validateSelectShippingPartnerInControllingBill)
interface Iprop {
    checkValidateCallBack?: (calback: () => Promise<boolean>) => void;
    clearErrorCallBack?: boolean;
}

export const ChoseShippingPartner = observer((props: Iprop) => {
    const [t, i18n, ready] = useTranslation('shipping', { keyPrefix: 'fee_and_code_reconciliation' });
    const { data } = useCreateControllingBillsContext();
    const refInputPrice = useRef<any>();
    let {
        register,
        handleSubmit,
        control,
        reset,
        check,
        clearError,
        formState: { errors }
    } = useForm<validateSelectShippingPartnerInControllingBill>({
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
        reset(data)
    }, [data])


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
        <div className="w-full basis-1/3 flex flex-col space-y-2" >
            <span className="font-medium text-md mb-[6px]">{t("shipping_partner")}</span>
            <Controller
                errorFocus={1}
                control={control}
                name={"shipping_partner"}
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
            {errors.shipping_partner?.message && <span className=' font-normal text-lsm text-red-300'>{t(errors.shipping_partner?.message)}</span>}
            <div className="flex flex-row space-x-2 items-start">
                <span>{t("deliver")}: </span>
                <div className="basis-1/3">
                    <Controller
                        errorFocus={1}
                        control={control}
                        name={"deliver"}
                        render={({ field: { onChange, onBlur, value } }) => {
                            return <InputEditing
                                placeholder={t('enter_fullname') || ''}
                                onChange={(value) => onChange(value)}
                                value={value}
                                disabled={data?.step !== 1}
                            />
                        }}
                    />
                    {errors.deliver?.message && <span className=' font-normal text-lsm text-red-300'>{t(errors.deliver?.message)}</span>}
                </div>
            </div>
        </div >
    )
})