import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { Controller, useForm } from "core-common";
import { useCreateInventorysContext } from "core-modules";
import { InventoryInforObject } from "core-server";
import { runInAction } from "mobx";
import { observer } from "mobx-react";
import moment from "moment";
import { useCallback, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { InventoryPurpose } from "src/modules/warehouse/components/inventory/create-items/Inventory-purpose";
import { DatePickerAnt, WapperFocus } from 'web-components';
import { SelectCreatorOrderWarehouseContainer, SelectWarehouseContainer } from "web-container";

interface IProps {
    checkValidateCallBack?: (calback: () => Promise<boolean>) => void;
    clearErrorCallBack?: boolean;
}


const resolver = classValidatorResolver(InventoryInforObject)

export const InfoInventory = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('inventory', { keyPrefix: 'create_inventory' });
    const { data } = useCreateInventorysContext();

    let {
        register,
        handleSubmit,
        control,
        reset,
        check,
        clearError,
        formState: { errors }
    } = useForm<InventoryInforObject>({
        defaultData: data,
        resolver,
        validateOnBlur: true,
        onDataStatus: (validated: boolean) => {
        }
    })

    const onCheck = useCallback(async () => {
        let check1 = await check();
        if (check1) {
            return true;
        } else {
            return false
        }
    }, [check]);

    useEffect(() => {
        reset(data);
    }, [data])

    useEffect(() => {
        if (props.checkValidateCallBack) {
            props.checkValidateCallBack(onCheck);
        }
        return () => {
            if (props.checkValidateCallBack)
                props.checkValidateCallBack(async () => { return true });
        }
    }, [props.checkValidateCallBack])

    useEffect(() => {
        if (props.clearErrorCallBack) {
            clearError()
        }
    }, [props.clearErrorCallBack])

    return (
        <div className="w-full min-h-[204px] flex flex-row py-2">
            {/* bill infomation */}
            <div className="basis-4/12 flex flex-col pr-4">
                <div className="w-full flex flex-row items-center justify-end space-x-2 mb-[6px]">
                    <span className='w-[138px] text-end font-normal text-md text-black'>{t('created_at')}:</span>
                    <div className="flex-[3]">
                        <span className='font-normal text-md text-black'>{moment(data?.created_at).format('DD/MM/YYYY')}</span>
                    </div>
                </div>
                <div className="w-full flex flex-row items-center justify-end space-x-2 mb-[6px]">
                    <span className='w-[138px] font-normal text-end text-md text-black'>{t('person_create')}:</span>
                    <div className="flex-[3] flex flex-col">
                        <SelectCreatorOrderWarehouseContainer
                            label={t('select_person') || ''}
                            placeholder={t('enter_search_staff') || ""}
                            onSelect={(value) => data!.created_by = value}
                            item={data.created_by}
                            disabled={true}
                            warehouse_id={data.warehouse?.id}
                        />
                    </div>
                </div>
                <div className="w-full flex flex-row items-center justify-end space-x-2 mb-[6px]">
                    <span className='w-[138px] text-end font-normal text-md text-black'>{t('warehouse_manager')}:</span>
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
                                        item={value}
                                        disabled={true}
                                        warehouse_id={data.warehouse?.id}
                                    />
                                }}
                            />
                        </WapperFocus>
                        {errors.storekeeper?.message && <span className=' font-normal text-lsm text-red-300'>{t(errors.storekeeper?.message)}</span>}
                    </div>
                </div>
                <div className="w-full flex flex-row items-start justify-end space-x-2 mb-[6px]">
                    <span className='w-[138px] text-end font-normal text-md text-black'>{t('warehouse')}:</span>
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
                                            // forceUpdate();
                                        }}
                                        item={value}
                                        disabled={true}
                                    />
                                }}
                            />
                        </WapperFocus>
                        {errors.warehouse?.message && <span className=' font-normal text-lsm text-red-300'>{t(errors.warehouse?.message)}</span>}
                    </div>
                </div>
                <div className="w-full flex flex-row items-start justify-end space-x-2 mb-[6px]">
                    <span className='w-[138px] text-end font-normal text-md text-black'>{t('checker')}:</span>
                    <div className="flex-[3]">
                        <WapperFocus className='h-full flex' isFocus={errors.checking_by?.errorFocus}>
                            <Controller
                                errorFocus={3}
                                control={control}
                                name={"checking_by"}
                                render={({ field: { onChange, onBlur, value } }) => {
                                    return <SelectCreatorOrderWarehouseContainer
                                        label={t('select_person') || ''}
                                        placeholder={t('enter_search_staff') || ''}
                                        onSelect={onChange}
                                        item={value}
                                        disabled={(data?.step !== 1) ? true : false}
                                        warehouse_id={data.warehouse?.id}
                                    />
                                }}
                            />
                        </WapperFocus>
                        {errors.checking_by?.message && <span className=' font-normal text-lsm text-red-300'>{t(errors.checking_by?.message)}</span>}
                    </div>
                </div>
                <div className="w-full flex flex-row items-start justify-end space-x-2">
                    <span className='w-[138px] text-end font-normal text-md text-black'>{t('deadline_at')}:</span>
                    <div className="flex-[3] flex flex-col">
                        <WapperFocus className='h-full flex' isFocus={errors.due_date?.errorFocus}>
                            <Controller
                                errorFocus={4}
                                control={control}
                                name={"due_date"}
                                render={({ field: { onChange, onBlur, value } }) => {
                                    return <DatePickerAnt
                                        placeholder={t('enter_due_date') || ''}
                                        format='DD/MM/YYYY'
                                        value={value ? moment(value, "YYYY-MM-DD HH:mm:ss") : undefined}
                                        onChange={(value) => onChange(value?.format("YYYY-MM-DD HH:mm:ss"))}
                                        disableDate='before'
                                        className="p-0 w-full"
                                    />
                                }}
                            />
                        </WapperFocus>
                        {errors.due_date?.message && <span className=' font-normal text-lsm text-red-300'>{t(errors.due_date?.message)}</span>}
                    </div>
                </div>
            </div>

            {/* Inventory purpose */}
            <div className="basis-4/12 flex flex-col px-4">
                <span className="font-medium text-md mb-[6px]">{t("inventory_purpose")}</span>
                <InventoryPurpose />
            </div>

            {/* render purpose infor */}
            {/* <div className="basis-4/12 flex flex-col">
                <RenderInventoryPurposeInfor />
            </div> */}
        </div >
    );
})