import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { IsNotEmpty, ValidateNested } from "class-validator";
import { Controller, useForm } from "core-common";
import { IUser, IWarehouseAddress, PACKING_WAREHOUSE_STATUS } from "core-model";
import { useCreatePackingWarehousesContext } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { useCallback, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { SelectCreatorOrderWarehouseContainer } from "src/based/containers/select-creator-order-warehouse";
import { SelectWarehouseContainer } from "src/based/containers/select-warehouse";
import { DatePickerAnt, WapperFocus } from "web-components";


export class CreateWarehousePackageInforObject {
    @ValidateNested()
    @IsNotEmpty({ message: 'error_warehouse_manager' })
    storekeeper?: IUser;

    @ValidateNested()
    @IsNotEmpty({ message: 'error_packing_by' })
    packing_by?: IUser;

    @ValidateNested()
    @IsNotEmpty({ message: 'error_warehouse_name' })
    warehouse?: IWarehouseAddress;
}


const resolver = classValidatorResolver(CreateWarehousePackageInforObject)
interface IProps {
    checkValidateCallBack: (calback: () => Promise<boolean>) => void;
}
export const InfoPacking = observer(({ checkValidateCallBack }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse-packing', { keyPrefix: 'create_packing' });
    const { data } = useCreatePackingWarehousesContext();
    let {
        register,
        handleSubmit,
        control,
        reset,
        check,
        clearError,
        formState: { errors }
    } = useForm<CreateWarehousePackageInforObject>({
        defaultData: data,
        resolver,
        validateOnBlur: true,
        // onDataStatus: (validated: boolean) => {
        // }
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
        if (checkValidateCallBack) {
            checkValidateCallBack(onCheck);
        }
        return () => {
            if (checkValidateCallBack)
                checkValidateCallBack(async () => { return true });
        }
    }, [checkValidateCallBack])

    useEffect(() => {
        if (!data.isValidation)
            clearError()
    }, [data.isValidation])

    return <div className="flex flex-col w-1/3">
        <div className="w-full flex flex-row items-center justify-end space-x-2 mb-[6px]">
            <span className='w-[100px] font-normal text-md text-black'>{t('created_at')}:</span>
            <div className="flex-[3]">
                <span className='font-normal text-md text-black'>{moment(data.created_at).format('DD/MM/YYYY')}</span>
            </div>
        </div>
        <div className="w-full flex flex-row items-center justify-end space-x-2 mb-[6px]">
            <span className='w-[100px] font-normal text-md text-black'>{t('person_create')}:</span>
            <div className="flex-[3] flex flex-col">
                <SelectCreatorOrderWarehouseContainer
                    label={t('select_person') || ''}
                    placeholder={t('enter_search_staff') || ""}
                    onSelect={(value) => data!.created_by = value}
                    id={data.created_by?.id}
                    disabled={(data?.step !== PACKING_WAREHOUSE_STATUS.STATUS_NEW) ? true : false}
                    warehouse_id={data.warehouse?.id}
                />
            </div>
        </div>
        <div className="w-full flex flex-row items-start justify-end space-x-2 mb-[6px]">
            <span className='w-[100px] font-normal text-md text-black'>{t('warehouse')}:</span>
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
                                // onSelect={(item) => {
                                //     onChange(item);
                                //     data.storekeeper = {
                                //         id: value.managed_by?.id,
                                //         fullname: value.managed_by?.fullname
                                //     }
                                //     forceUpdate();
                                // }}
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
            <span className='w-[100px] font-normal text-md text-black'>{t('warehouse_manager')}:</span>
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
                                warehouse_id={data.warehouse?.id}
                                item={data.storekeeper}
                                disabled={true}
                            />
                        }}

                    />
                </WapperFocus>
            </div>
        </div>

        <div className="w-full flex flex-row items-start justify-end space-x-2 mb-[6px]">
            <span className='w-[100px] font-normal text-md text-black'>{t('packers')}:</span>
            <div className="flex-[3]">
                <WapperFocus className='h-full flex' isFocus={errors.packing_by?.errorFocus}>
                    <Controller
                        errorFocus={3}
                        control={control}
                        name={"packing_by"}
                        render={({ field: { onChange, onBlur, value } }) => {
                            return <SelectCreatorOrderWarehouseContainer
                                label={t('select_person') || ''}
                                placeholder={t('enter_search_staff') || ''}
                                onSelect={(v) => {
                                    onChange(v)
                                }}
                                warehouse_id={data.warehouse?.id}
                                id={value?.id}
                                disabled={data?.step !== PACKING_WAREHOUSE_STATUS.STATUS_NEW}
                            />
                        }}
                    />
                </WapperFocus>
                {errors.packing_by?.message && <span className=' font-normal text-lsm text-red-300'>{t(errors.packing_by?.message)}</span>}

            </div>
        </div>
        <div className="w-full flex flex-row items-start justify-end space-x-2">
            <span className='w-[100px] font-normal text-md text-black'>{t('packing_due_date')}:</span>
            <div className="flex-[3] flex flex-col border-b-[1px] border-gray-100">
                <DatePickerAnt
                    placeholder={t('packing_due_date') || ''}
                    format='DD/MM/YYYY'
                    value={data.due_date ? moment(data.due_date, "YYYY-MM-DD") : undefined}
                    onChange={(value) => {
                        data.due_date = (moment(value).format('YYYY-MM-DD'));
                    }}
                    minimumDate={moment().startOf('date')}
                    className="p-0 w-full"
                    disabled={data?.step !== PACKING_WAREHOUSE_STATUS.STATUS_NEW}
                />
            </div>
        </div>
    </div>
})