import { classValidatorResolver } from '@hookform/resolvers/class-validator';
import { mdiRadioboxBlank, mdiRadioboxMarked } from '@mdi/js';
import { Icon } from '@mdi/react';
import { Controller, useForm } from 'core-common';
import { DELIVERY_RECIEVE_LOCATION_TYPE } from 'core-model';
import { useCreateImportWarehousesContext } from "core-modules";
import { CreateImportDeliveryObject } from 'core-server';
import { observer } from "mobx-react";
import { useCallback, useEffect } from 'react';
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { InputEditing, WapperFocus } from 'web-components';

const resolver = classValidatorResolver(CreateImportDeliveryObject)

interface IProps {
    checkValidateCallBack?: (calback: () => Promise<boolean>) => void;
    clearErrorCallBack?: boolean;
}

export const DeliveryReceiveLocation = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { data } = useCreateImportWarehousesContext();

    const dataPlace = [
        { key: DELIVERY_RECIEVE_LOCATION_TYPE.AT_DOOR_VENDOR, label: t('vendor_warehouse') },
        { key: DELIVERY_RECIEVE_LOCATION_TYPE.AT_DORR_COMPANY, label: t('company_warehouse') },
        { key: DELIVERY_RECIEVE_LOCATION_TYPE.AT_OTHER, label: t('other_place') },
    ]

    let {
        register,
        handleSubmit,
        control,
        reset,
        check,
        clearError,
        formState: { errors }
    } = useForm<CreateImportDeliveryObject>({
        defaultData: data,
        resolver,
        validateOnBlur: true,
        onDataStatus: (validated: boolean) => {
        }
    })

    useEffect(() => {
        if (data) {
            reset(data)
            onClear()
        }
    }, [data])

    const onClear = useCallback(async () => {
        return clearError();
    }, [clearError]);

    const onCheck = useCallback(async () => {
        return check();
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

    return (
        <div className="w-full flex flex-col">
            <span className='text-lmd font-medium text-black mb-[6px]'>{t('tab_recive')}:</span>
            {dataPlace.map((item, index) =>
                <div key={index}>
                    <WapperFocus className='h-full flex' isFocus={errors.delivery_receive_location_type?.errorFocus}>
                        <Controller
                            errorFocus={6}
                            control={control}
                            name={"delivery_receive_location_type"}
                            render={({ field: { onChange, onBlur, value } }) => {
                                return <button onClick={() => {
                                    onChange(Number(item.key))
                                }}
                                    disabled={(data?.step !== 1) ? true : false}
                                    className="flex items-center space-x-1" >
                                    <div className='w-6 h-6 flex flex-none justify-center items-center hover:bg-gray-200 active:bg-gray-200 active:border-gray-300 active:border rounded-full'>
                                        {item.key != value ?
                                            <Icon path={mdiRadioboxBlank}
                                                size={"16px"} color={Colors.gray[700]}
                                            />
                                            :
                                            <Icon path={mdiRadioboxMarked}
                                                size={"16px"} color={Colors.blue[600]}
                                            />
                                        }
                                    </div>
                                    <span className={data.delivery_receive_location_type === item.key ? "text-black text-md" : "text-gray-900 text-md"}>{item.label}</span>
                                </button>
                            }}
                        />
                    </WapperFocus>


                    <div className='px-7'>
                        {(data.delivery_receive_location_type === 2 && item.key === 2 && data?.warehouse) &&
                            <span className='text-md'>{data?.warehouse?.name}</span>
                        }
                        {(data.delivery_receive_location_type === 3 && item.key === 3) &&
                            <InputEditing
                                placeholder={t('enter_place') || ''}
                                className='mt-[2px]'
                                onChange={(value) => data!.delivery_receive_location = value}
                                value={data?.delivery_receive_location}
                            />
                        }
                    </div>
                </div>
            )}
            {errors.delivery_receive_location_type?.message && <span className=' font-normal text-lsm text-red-300'>{t(errors.delivery_receive_location_type?.message)}</span>}
        </div >
    );
})