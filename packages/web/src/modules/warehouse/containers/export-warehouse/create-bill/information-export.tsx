import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { Controller, useForm } from "core-common";
import { useCreateExportWarehousesContext } from "core-modules";
import { CreateExportWarehouseInforObject } from "core-server";
import { runInAction } from "mobx";
import { observer } from "mobx-react";
import moment from "moment";
import { useCallback, useEffect, useReducer } from "react";
import { useTranslation } from "react-i18next";
import { DatePickerAnt, WapperFocus } from 'web-components';
import { SelectCreatorOrderWarehouseContainer, SelectWarehouseContainer } from "web-container";
interface Iprops {
    checkValidateCallBack?: (calback: () => Promise<boolean>) => void;
    clearErrorCallBack?: boolean;
}

const resolver = classValidatorResolver(CreateExportWarehouseInforObject)

export const InformationpExport = observer((props: Iprops) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { data } = useCreateExportWarehousesContext();
    const [, forceUpdate] = useReducer(x => x + 1, 0);

    let {
        register,
        handleSubmit,
        control,
        reset,
        check,
        clearError,
        formState: { errors }
    } = useForm<CreateExportWarehouseInforObject>({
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
                <span className='w-[120px] text-right font-normal text-md text-black'>{t('export_warehouse')}:</span>
                <div className="flex-[3]" >
                    <WapperFocus className='h-full flex' isFocus={errors.warehouse?.errorFocus}>
                        <Controller
                            errorFocus={2}
                            control={control}
                            name={"warehouse"}
                            render={({ field: { onChange, onBlur, value } }) => {
                                return <SelectWarehouseContainer
                                    label={t('select_warehouse') || ''}
                                    placeholder={t('enter_search_warehouse') || ''}
                                    onSelect={(value) => {
                                        onChange(value)
                                        runInAction(() => {
                                            data.storekeeper = {
                                                id: value.managed_by?.id,
                                                fullname: value.managed_by?.fullname
                                            }
                                        })
                                        forceUpdate();
                                    }}
                                    item={value}
                                    disabled
                                />
                            }}
                        />
                    </WapperFocus>
                    {errors.warehouse?.message && <span className=' font-normal text-lsm text-red-300'>{t(errors.warehouse?.message)}</span>}

                </div>
            </div>
            <div className="w-full flex flex-row items-start justify-end space-x-2 mb-[6px]">
                <span className='w-[120px] text-right font-normal text-md text-black'>{t('warehouse_manager')}:</span>
                <div className="flex-[3]">
                    <WapperFocus className='h-full flex' isFocus={errors.storekeeper?.errorFocus}>
                        <Controller
                            errorFocus={1}
                            control={control}
                            name={"storekeeper"}
                            render={({ field: { onChange, onBlur, value } }) => {
                                return <SelectCreatorOrderWarehouseContainer
                                    label={t('select_person') || ''}
                                    placeholder={t('enter_search_staff') || ''}
                                    onSelect={onChange}
                                    // id={value?.id}
                                    item={value}
                                    disabled
                                    warehouse_id={data.warehouse?.id}
                                />
                            }}
                        />
                    </WapperFocus>
                    {errors.storekeeper?.message && <span className=' font-normal text-lsm text-red-300'>{t(errors.storekeeper?.message)}</span>}
                </div>
            </div>
            <div className="w-full flex flex-row items-start justify-end space-x-2 mb-[6px]">
                <span className='w-[120px] text-right font-normal text-md text-black'>{t('exporter')}:</span>
                <div className="flex-[3]">
                    <WapperFocus className='h-full flex' isFocus={errors.export_by?.errorFocus}>
                        <Controller
                            errorFocus={3}
                            control={control}
                            name={"export_by"}
                            render={({ field: { onChange, onBlur, value } }) => {
                                return <SelectCreatorOrderWarehouseContainer
                                    label={t('select_person') || ''}
                                    placeholder={t('enter_search_staff') || ''}
                                    onSelect={onChange}
                                    id={value?.id}
                                    disabled={data?.step !== 1}
                                    warehouse_id={data.warehouse?.id}
                                />
                            }}
                        />
                    </WapperFocus>
                    {errors.export_by?.message && <span className=' font-normal text-lsm text-red-300'>{t(errors.export_by?.message)}</span>}
                </div>
            </div>
            <div className="w-full flex flex-row items-start justify-end space-x-2">
                <span className='w-[120px] text-right font-normal text-md text-black'>{t('exported_at')}:</span>
                <div className="flex-[3] flex flex-col " onClick={e => e.stopPropagation()}>
                    <WapperFocus className='h-full w-full flex' isFocus={errors.export_at?.errorFocus}>
                        <Controller
                            errorFocus={4}
                            control={control}
                            name={"export_at"}
                            render={({ field: { onChange, onBlur, value } }) => {
                                return <DatePickerAnt
                                    placeholder={t('exported_at') || ''}
                                    format='DD/MM/YYYY'
                                    minimumDate={moment().startOf('date')}
                                    value={value ? moment(value) : undefined}
                                    onChange={(value) => onChange(value?.toISOString())}
                                    // disableDate='before'
                                    disabled={data?.step !== 1}
                                    className="p-0 w-full"
                                />
                            }}
                        />
                    </WapperFocus>
                    {errors.export_at?.message && <span className=' font-normal text-lsm text-red-300'>{t(errors.export_at?.message)}</span>}

                </div>
            </div>
        </div>
    )
})