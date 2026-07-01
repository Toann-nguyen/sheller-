import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import classNames from "classnames";
import { Controller, useForm } from "core-common";
import { useCreateImportWarehousesContext } from "core-modules";
import { CreateImportWarehouseInforObject } from "core-server";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import moment from "moment";
import { useCallback, useEffect, useReducer } from "react";
import { useTranslation } from "react-i18next";
import { DatePickerAnt, WapperFocus } from "web-components";
import { SelectCreatorOrderWarehouseContainer, SelectWarehouseContainer } from "web-container";

interface IProps {
    checkValidateCallBack?: (calback: () => Promise<boolean>) => void;
    clearErrorCallBack?: boolean;
}

const resolver = classValidatorResolver(CreateImportWarehouseInforObject)

export const InforBill = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { data } = useCreateImportWarehousesContext();
    const [, forceUpdate] = useReducer(x => x + 1, 0);
    const { sessionStore } = useCoreStores();
    let {
        register,
        handleSubmit,
        control,
        reset,
        check,
        clearError,
        formState: { errors }
    } = useForm<CreateImportWarehouseInforObject>({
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
        if (check1) {
            return true;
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

    useEffect(() => {
        reset(data)
    }, [data])

    return (
        <div className="w-full flex flex-col pr-3">
            <div className="w-full flex flex-row items-center justify-end space-x-2 mb-[6px]">
                <span className='flex-none text-right w-[140px] font-normal text-md text-black'>{t('created_at')}:</span>
                <div className="w-3/4">
                    <span className='font-normal text-md text-black'>{moment(data?.created_at).format('DD/MM/YYYY')}</span>
                </div>
            </div>
            <div className="w-full flex flex-row items-center justify-end space-x-2 mb-[6px]">
                <span className='flex-none text-right w-[140px] font-normal text-md text-black'>{t('person_create')}:</span>
                <div className="w-3/4">
                    <SelectCreatorOrderWarehouseContainer
                        label={t('select_person') || ''}
                        placeholder={t('enter_search_staff') || ''}
                        onSelect={(value) => data!.created_by = value}
                        id={data?.created_by.id}
                        disabled
                        warehouse_id={data.warehouse?.id}
                    />
                </div>
            </div>
            <div className="w-full flex flex-row items-start justify-end space-x-2 mb-[6px]">
                <span className='flex-none text-right w-[140px] font-normal text-md text-black'>{t('import_warehouse')}:</span>
                <div className="w-3/4">
                    <WapperFocus className='h-full flex' isFocus={errors.warehouse?.errorFocus}>
                        <Controller
                            errorFocus={1}
                            control={control}
                            name={"warehouse"}
                            render={({ field: { onChange, onBlur, value } }) => {
                                return <SelectWarehouseContainer
                                    label={t('select_warehouse') || ''}
                                    placeholder={t('enter_search_warehouse') || ''}
                                    onSelect={(value) => {
                                        onChange(value)
                                        // runInAction(() => {
                                        //     data.storekeeper = {
                                        //         id: value.managed_by?.id,
                                        //         fullname: value.managed_by?.fullname
                                        //     }
                                        // })
                                        // forceUpdate()
                                    }}
                                    includes={sessionStore.myWarehouses?.map((x => x.id))}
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
                <span className='flex-none text-right w-[140px] font-normal text-md text-black'>{t('warehouse_manager')}:</span>
                <div className="w-3/4">
                    <WapperFocus className='h-full flex' isFocus={errors.storekeeper?.errorFocus}>
                        <Controller
                            errorFocus={2}
                            control={control}
                            name={"storekeeper"}
                            render={({ field: { onChange, onBlur, value } }) => {
                                return <SelectCreatorOrderWarehouseContainer
                                    label={t('select_person') || ''}
                                    placeholder={t('enter_search_staff') || ''}
                                    onSelect={onChange}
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
                <span className='flex-none text-right w-[140px] font-normal text-md text-black'>{t('importer')}:</span>
                <div className="w-3/4">
                    <WapperFocus className='h-full flex' isFocus={errors.deliver_man?.errorFocus}>
                        <Controller
                            errorFocus={3}
                            control={control}
                            name={"deliver_man"}
                            render={({ field: { onChange, onBlur, value } }) => {
                                return <SelectCreatorOrderWarehouseContainer
                                    label={t('select_person') || ''}
                                    placeholder={t('enter_search_staff') || ''}
                                    onSelect={onChange}
                                    id={value && value.id}
                                    disabled={(data?.step !== 1) ? true : false}
                                    warehouse_id={data.warehouse?.id}
                                />
                            }}
                        />
                    </WapperFocus>
                    {errors.deliver_man?.message && <span className=' font-normal text-lsm text-red-300'>{t(errors.deliver_man?.message)}</span>}

                </div>
            </div>
            <div className="w-full flex flex-row items-start justify-end space-x-2">
                <span className='flex-none text-right w-[140px] font-normal text-md text-black'>{t('imported_at')}:</span>
                <div className={classNames("w-3/4 border-gray-100")}>
                    {(data?.step !== 1) &&
                        <span className='font-normal text-md text-black'>{moment(data?.imported_at).format('DD/MM/YYYY')}</span>
                    }
                    {data?.step === 1 &&
                        <>
                            <WapperFocus className='h-full flex' isFocus={errors.imported_at?.errorFocus}>
                                <Controller
                                    errorFocus={4}
                                    control={control}
                                    name={"imported_at"}
                                    render={({ field: { onChange, onBlur, value } }) => {
                                        return <DatePickerAnt
                                            placeholder={t('imported_at') || ''}
                                            format='DD/MM/YYYY'
                                            value={value ? moment(value, "YYYY-MM-DD HH:mm:ss") : undefined}
                                            onChange={(value) => onChange(moment(value).format("YYYY-MM-DD HH:mm:ss"))}
                                            // minimumDate={moment().startOf('date')}
                                            className="p-0 w-full"
                                        />
                                    }}
                                />
                            </WapperFocus>
                            {errors.imported_at?.message && <span className=' font-normal text-lsm text-red-300'>{t(errors.imported_at?.message)}</span>}
                        </>
                    }
                </div>
            </div>
        </div>
    );
})