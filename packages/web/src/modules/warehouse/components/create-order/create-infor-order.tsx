import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import classNames from "classnames";
import { Controller, useForm } from "core-common";
import { INVENTORY_IMPORT_STATUS } from "core-model";
import { useCreateOrderWarehouseContext } from "core-modules";
import { CreateOrderWarehouseInforObject } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { useCallback, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { DatePickerAnt, WapperFocus } from "web-components";
import { SelectCreatorOrderWarehouseContainer, SelectWarehouseContainer } from "web-container";

interface IProps {
    checkValidateCallBack?: (calback: () => Promise<boolean>) => void;
    clearErrorCallBack?: boolean;
}

const resolver = classValidatorResolver(CreateOrderWarehouseInforObject)

export const CreateInforOrder = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_order' });
    const { data } = useCreateOrderWarehouseContext();

    let {
        register,
        handleSubmit,
        control,
        reset,
        check,
        clearError,
        formState: { errors }
    } = useForm<CreateOrderWarehouseInforObject>({
        defaultData: data,
        resolver,
        validateOnBlur: true,
        onDataStatus: (validated: boolean) => {
        }
    })

    useEffect(() => {
        reset(data);
    }, [data])

    const onClear = useCallback(async () => {
        return clearError();
    }, [clearError]);

    const onCheck = useCallback(async () => {
        return check();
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
    }, [props.checkValidateCallBack])

    useEffect(() => {
        if (props.clearErrorCallBack) {
            onClear();
        }
    }, [props.clearErrorCallBack])

    return (
        <div className="w-full flex flex-col px-4 py-3 space-y-1">
            <div className="w-full flex flex-row items-center space-x-2">
                <div className="w-[140px] flex justify-end">
                    <span className='font-normal text-md text-black'>{t('created_at')}:</span>
                </div>
                <div className="w-2/5">
                    <span className='font-normal text-md text-black'>{moment().format('DD/MM/YYYY')}</span>
                </div>
            </div>
            <div className="w-full flex flex-row items-center space-x-2">
                <div className="w-[140px] flex justify-end">
                    <span className='font-normal text-md text-black'>{t('created_by')}:</span>
                </div>
                <div className="w-2/5">
                    <SelectCreatorOrderWarehouseContainer
                        label={t('order_by_placeholder') || ''}
                        placeholder={t('order_by_placeholder') || ''}
                        onSelect={(value) => data!.created_by = value}
                        item={data?.created_by}
                        disabled
                        warehouse_id={data.warehouse?.id}
                    />

                </div>
            </div>

            <div className="w-full flex flex-row items-start space-x-2">
                <div className="w-[140px] flex justify-end">
                    <span className='font-normal text-md text-black'>{t('warehouse')}:</span>
                </div>
                <div className="w-2/5">
                    <WapperFocus className='h-full flex' isFocus={errors.warehouse?.errorFocus}>
                        <Controller
                            errorFocus={2}
                            control={control}
                            name={"warehouse"}
                            render={({ field: { onChange, onBlur, value } }) => {
                                return <SelectWarehouseContainer
                                    label={t('warehouse_placeholder') || ''}
                                    placeholder={t('warehouse_placeholder') || ''}
                                    onSelect={onChange}
                                    item={value}
                                    disabled
                                />
                            }}
                        />
                    </WapperFocus>
                    {errors.warehouse?.message && <span className=' font-normal text-lsm text-red-300'>{t(errors.warehouse?.message)}</span>}
                </div>
            </div>
            <div className="w-full flex flex-row items-start space-x-2">
                <div className="w-[140px] flex justify-end">
                    <span className='font-normal text-md text-black'>{t('order_by')}:</span>
                </div>
                <div className="w-2/5">
                    <WapperFocus className='h-full flex' isFocus={errors.order_by?.errorFocus}>
                        <Controller
                            errorFocus={1}
                            control={control}
                            name={"order_by"}
                            render={({ field: { onChange, onBlur, value } }) => {
                                return <SelectCreatorOrderWarehouseContainer
                                    label={t('order_by_placeholder') || ''}
                                    placeholder={t('order_by_placeholder') || ''}
                                    onSelect={onChange}
                                    item={value}
                                    warehouse_id={data.warehouse?.id}
                                    disabled={data?.status < INVENTORY_IMPORT_STATUS.STATUS_FINISHED ? false : true}
                                />
                            }}
                        />
                    </WapperFocus>
                    {errors.order_by?.message && <span className=' font-normal text-lsm text-red-300'>{t(errors.order_by?.message)}</span>}
                </div>
            </div>
            <div className="w-full flex flex-row items-start space-x-2">
                <div className="w-[140px] flex justify-end flex-none">
                    <span className='font-normal text-md text-black'>{t('imported_at')}:</span>
                </div>
                <div className="w-2/5">
                    {data?.status >= INVENTORY_IMPORT_STATUS.STATUS_FINISHED ?
                        <span className='font-normal text-md text-black'>{moment(data?.imported_at).format('DD/MM/YYYY')}</span>
                        :
                        <>
                            <WapperFocus className={classNames('w-full')} isFocus={errors.imported_at?.errorFocus}>
                                <Controller
                                    errorFocus={3}
                                    control={control}
                                    name={"imported_at"}
                                    render={({ field: { onChange, onBlur, value } }) => {
                                        return <DatePickerAnt
                                            placeholder={t('imported_at') || ''}
                                            format='DD/MM/YYYY'
                                            value={value ? moment(value, "YYYY-MM-DD HH:mm:ss") : undefined}
                                            onChange={(value) => onChange(value?.toISOString())}
                                            disableDate='before'
                                            className="p-0"
                                        />
                                    }}
                                />
                            </WapperFocus>
                            {errors.imported_at?.message && <span className=' font-normal text-lsm text-red-300'>{t(errors.imported_at?.message)}</span>}
                        </>
                    }
                </div>
            </div>
            <div className="w-full flex flex-row items-start space-x-2">
                <div className="w-[140px] flex justify-end flex-none">
                    <span className='font-normal text-md text-black'>{t('reason')}:</span>
                </div>
                <WapperFocus className='w-full h-full flex' isFocus={errors.reason?.errorFocus}>
                    <Controller
                        errorFocus={4}
                        control={control}
                        name={"reason"}
                        render={({ field: { onChange, onBlur, value } }) => {
                            return <div className="w-full flex flex-col">
                                <textarea className="w-10/12 h-[80px] px-3 py-[10px] border placeholder:text-gray-500 focus:outline-none"
                                    style={{ resize: 'none' }}
                                    placeholder={t('reason_placeholder') || ''}
                                    onChange={(e) => onChange(e.target.value)}
                                    value={value || ''}
                                    disabled={data?.status < INVENTORY_IMPORT_STATUS.STATUS_FINISHED ? false : true}
                                ></textarea>
                                <div className="w-10/12 flex items-start">
                                    {errors.reason?.message && <span className=' font-normal text-lsm text-red-300'>{t(errors.reason?.message)}</span>}
                                </div>
                            </div>
                        }}
                    />
                </WapperFocus>
            </div>
        </div>
    );
})