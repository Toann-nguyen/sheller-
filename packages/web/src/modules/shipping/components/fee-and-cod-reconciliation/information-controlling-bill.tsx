import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { Controller, useForm } from "core-common";
import { useCreateControllingBillsContext } from "core-modules";
import { ValidateBasicInforInControllingBill } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { useCallback, useEffect, useReducer } from "react";
import { useTranslation } from "react-i18next";
import { DatePickerAnt, WapperFocus } from 'web-components';
import { SelectCreatorOrderWarehouseContainer } from "web-container";
interface Iprops {
    checkValidateCallBack?: (calback: () => Promise<boolean>) => void;
    clearErrorCallBack?: boolean;
}

const resolver = classValidatorResolver(ValidateBasicInforInControllingBill)

export const InformationCheckSheet = observer((props: Iprops) => {
    const [t, i18n, ready] = useTranslation('shipping', { keyPrefix: 'fee_and_code_reconciliation' });
    const { data } = useCreateControllingBillsContext();
    const [, forceUpdate] = useReducer(x => x + 1, 0);

    let {
        register,
        handleSubmit,
        control,
        reset,
        check,
        clearError,
        formState: { errors }
    } = useForm<ValidateBasicInforInControllingBill>({
        defaultData: data,
        resolver,
        validateOnBlur: true,
        onDataStatus: (validated: boolean) => {
        }
    })

    const onCheck = useCallback(async () => {
        const check1 = await check();
        if (check1) {
            return true
        }
        return false
    }, [check]);

    const onClear = useCallback(async () => {
        return clearError();
    }, [clearError]);

    useEffect(() => {
        reset(data)
    }, [data])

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

    return (
        <div className="basis-1/3 flex flex-col pl-[20px] pr-4">
            <div className="w-full flex flex-row items-center justify-end space-x-2 mb-[6px]">
                <span className='w-[120px] text-right font-normal text-md text-black'>{t('created_at')}:</span>
                <div className="flex-[3]">
                    <span className='font-normal text-md text-black'>{moment(data?.created_at).format('DD/MM/YYYY')}</span>
                </div>
            </div>
            <div className="w-full flex flex-row items-center justify-end space-x-2 mb-[6px]">
                <span className='w-[120px] text-right font-normal text-md text-black'>{t('person_create')}:</span>
                <div className="flex-[3] flex flex-col">
                    <SelectCreatorOrderWarehouseContainer
                        label={t('select_person') || ''}
                        placeholder={t('enter_search_staff') || ""}
                        onSelect={(value) => data!.created_by = value}
                        item={data?.created_by}
                        disabled
                    />
                </div>
            </div>
            <div className="w-full flex flex-row items-start justify-end space-x-2 mb-[6px]">
                <span className='w-[120px] text-right font-normal text-md text-black'>{t('receiver')}:</span>
                <div className="flex-[3]">
                    <WapperFocus className='h-full flex' isFocus={errors.controller?.errorFocus}>
                        <Controller
                            errorFocus={3}
                            control={control}
                            name={"receiver"}
                            render={({ field: { onChange, onBlur, value } }) => {
                                return <SelectCreatorOrderWarehouseContainer
                                    label={t('select_person') || ''}
                                    placeholder={t('enter_search_staff') || ''}
                                    onSelect={(user) => onChange(user)}
                                    id={value?.id}
                                    disabled={data?.step !== 1}
                                    warehouse_id={data.warehouse?.id}
                                />
                            }}
                        />
                    </WapperFocus>
                    {errors.receiver?.message && <span className=' font-normal text-lsm text-red-300'>{t(errors.receiver?.message)}</span>}
                </div>
            </div>
            <div className="w-full flex flex-row items-start justify-end space-x-2 mb-[6px]">
                <span className='w-[120px] text-right font-normal text-md text-black'>{t('controller')}:</span>
                <div className="flex-[3]">
                    <WapperFocus className='h-full flex' isFocus={errors.controller?.errorFocus}>
                        <Controller
                            errorFocus={3}
                            control={control}
                            name={"controller"}
                            render={({ field: { onChange, onBlur, value } }) => {
                                return <SelectCreatorOrderWarehouseContainer
                                    label={t('select_person') || ''}
                                    placeholder={t('enter_search_staff') || ''}
                                    onSelect={(user) => onChange(user)}
                                    id={value?.id}
                                    disabled={data?.step !== 1}
                                    warehouse_id={data.warehouse?.id}
                                />
                            }}
                        />
                    </WapperFocus>
                    {errors.controller?.message && <span className=' font-normal text-lsm text-red-300'>{t(errors.controller?.message)}</span>}
                </div>
            </div>
            <div className="w-full flex flex-row items-start justify-end space-x-2">
                <span className='w-[120px] text-right font-normal text-md text-black'>{t('fee_check_at')}:</span>
                <div className="flex-[3] flex flex-col " onClick={e => e.stopPropagation()}>
                    <WapperFocus className='h-full w-full flex' isFocus={errors.fee_check_at?.errorFocus}>
                        <Controller
                            errorFocus={4}
                            control={control}
                            name={"fee_check_at"}
                            render={({ field: { onChange, onBlur, value } }) => {
                                return <DatePickerAnt
                                    format='DD/MM/YYYY'
                                    minimumDate={moment().startOf('date')}
                                    value={value ? moment(value) : undefined}
                                    onChange={(value) => onChange(value?.toISOString())}
                                    className="p-0 w-full"
                                    disabled={data?.step !== 1}
                                />
                            }}
                        />
                    </WapperFocus>
                    {errors.fee_check_at?.message && <span className=' font-normal text-lsm text-red-300'>{t(errors.fee_check_at?.message)}</span>}
                </div>
            </div>
        </div>
    )
})