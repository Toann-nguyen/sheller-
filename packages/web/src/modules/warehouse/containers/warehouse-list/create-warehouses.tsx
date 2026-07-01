import { classValidatorResolver } from '@hookform/resolvers/class-validator';
import { Controller, useForm } from 'core-common';
import { ListWarehousesContextType, UploadFileCase, useCreateWarehousesContext } from 'core-modules';
import { CreateWarehousesObject, ImagesProductModel } from 'core-server';
import { observer } from 'mobx-react';
import { useCallback, useContext, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { v4 } from 'uuid';
import { uploadProcessService } from "web-common";
import { ButtonBase, CheckBox, InputEditing, RadioGroup, Toast, UploadSingleImage } from 'web-components';
import { SelectAdress, SelectCreatorOrderWarehouseContainer } from 'web-container';
interface IProps {
    context: any;
}

const resolver = classValidatorResolver(CreateWarehousesObject)

export const CreateWarehouseContainer = observer((props: IProps) => {
    const [t] = useTranslation('warehouse', { keyPrefix: 'list_warehouse' });
    const { setCreate, onRefresh, itemUpdate, setItemUpdate, isCreate } = useContext(props.context) as ListWarehousesContextType;
    const { data, onUpdate, clearData, onSubmit } = useCreateWarehousesContext();
    const {
        register,
        handleSubmit,
        control,
        reset,
        check,
        clearError,
        formState: { errors }
    } = useForm<CreateWarehousesObject>({
        defaultData: data,
        resolver,
        validateOnBlur: true,
        onDataStatus: (validated: boolean) => { }
    })

    const onCheck = useCallback(async () => {
        return check();
    }, [check]);

    const onAddNew = async () => {
        if (!await onCheck()) {
            return;
        }

        let res = await onSubmit();
        if (res.status) {
            Toast(t('create_success'), 'success')
            onClose()
            onRefresh()
        } else {
            Toast(res.message, 'error')
        }
    };

    const onUpdateData = async () => {
        console.log("onUpdate");

        if (!await onCheck()) {
            return;
        }
        console.log("onUpdate111");
        let res = await onUpdate();
        if (res.status) {
            Toast(t('update_success'), 'success')
            onClose()
            onRefresh()
        } else {
            Toast(res.message, 'error')
        }
    };


    const onClose = () => {
        setCreate(false);
        setItemUpdate(undefined);
        clearData();
        clearError()
    }

    useEffect(() => {
        if (data?.manager?.phone_number) {
            data.phone_number = data?.manager?.phone_number;
        }
    }, [data?.manager])

    const readFile = (file) => {
        if (file) {
            let item = new ImagesProductModel()
            item.image_link = URL.createObjectURL(file);
            item.id_mapping = v4();
            data.images = item;
            let uc = new UploadFileCase(file, file.name);
            uploadProcessService.doJob(uc, true, item.id_mapping).then(async (resFile) => {
                if (resFile)
                    item.id = resFile.id;
            })
        }
    }
    if (data.is_active == undefined) {
        data.is_active = 1
    }
    console.log("itemUpdate", itemUpdate);

    return (
        <div className='w-full'>
            <div className='py-[14px] px-3 border-b border-gray-100'>
                <span className='font-medium text-llg text-black'>{t('header')}</span>
            </div>
            <div className='w-full flex flex-row px-3 py-[10px]'>
                <div className='w-1/2 flex flex-col space-y-1'>
                    <div className="flex flex-row space-x-2 mb-2">
                        <div className="w-[130px] flex flex-none justify-end">
                            <span className='font-medium text-llg text-black'>{t('name')}:</span>
                        </div>
                        <div className="w-full flex flex-col">
                            <Controller
                                control={control}
                                name={"name"}
                                render={({ field: { onChange, onBlur, value } }) => {
                                    return <InputEditing
                                        className='font-medium text-llg'
                                        placeholder={t('name_placeholder') || ''}
                                        value={value}
                                        onChange={onChange}
                                    />
                                }}
                            />
                            {errors.name?.message && <span className=' font-normal text-lsm text-red-300'>{t(errors.name?.message)}</span>}
                        </div>
                    </div>
                    <div className="flex flex-row space-x-2">
                        <div className="w-[130px] flex flex-none justify-end">
                            <span className='text-md text-black'>{t('manager')}:</span>
                        </div>
                        <div className="w-full flex flex-col">
                            <Controller
                                control={control}
                                name={"manager"}
                                render={({ field: { onChange, onBlur, value } }) => {
                                    return <SelectCreatorOrderWarehouseContainer
                                        label={t('manager_placeholder') || ''}
                                        placeholder={t('manager_placeholder') || ''}
                                        item={value}
                                        onSelect={onChange}
                                        isWarehouseManager
                                    />
                                }}
                            />
                            {errors.manager?.message && <span className=' font-normal text-lsm text-red-300'>{t(errors.manager?.message)}</span>}
                        </div>
                    </div>
                    <div className="flex flex-row space-x-2 mb-2">
                        <div className="w-[130px] flex flex-none justify-end">
                            <span className='text-md text-black'>{t('phone')}:</span>
                        </div>
                        <div className="w-full flex flex-col">
                            <Controller
                                control={control}
                                name={"phone_number"}
                                render={({ field: { onChange, onBlur, value } }) => {
                                    return <InputEditing
                                        placeholder={t('phone_placeholder') || ''}
                                        value={value}
                                        onChange={onChange}
                                    />
                                }}
                            />
                            {errors.phone_number?.message && <span className=' font-normal text-lsm text-red-300'>{t(errors.phone_number?.message)}</span>}
                        </div>
                    </div>
                    <div className='w-full flex flex-row space-x-2'>
                        <div className=' w-[130px] flex flex-row justify-end flex-none '>
                            <span>{t('city')}:</span>
                        </div>
                        <div className='w-full flex flex-col'>
                            <SelectAdress
                                type='city'
                                callbackAdress={(value) => {
                                    if (value != data.province) {
                                        data.district = undefined;
                                        data.ward = undefined;
                                    }
                                    data.province = value;
                                }}
                                value={data?.province}
                            />
                            {errors.province?.message && <span className=' font-normal text-lsm text-red-300'>{t(errors.province?.message)}</span>}
                        </div>
                    </div>
                    <div className='w-full flex flex-row space-x-2'>
                        <div className=' w-[130px] flex flex-row justify-end flex-none '>
                            <span>{t('district')}:</span>
                        </div>
                        <div className='w-full flex flex-col'>
                            <SelectAdress
                                type='district'
                                disable={!data?.province}
                                provinceId={String(data?.province?.gso_id)}
                                callbackAdress={(value) => {
                                    if (value !== data.district) {
                                        data.ward = undefined;
                                    }
                                    data.district = value;
                                }}
                                value={data?.district}
                            />
                            {errors.district?.message && <span className=' font-normal text-lsm text-red-300'>{t(errors.district?.message)}</span>}
                        </div>
                    </div>
                    <div className='w-full flex flex-row space-x-2'>
                        <div className=' w-[130px] flex flex-row justify-end flex-none '>
                            <span>{t('sub_district')}:</span>
                        </div>
                        <div className='w-full flex flex-col'>
                            <SelectAdress
                                type='wards'
                                disable={!data?.district}
                                districtId={String(data?.district?.gso_id)}
                                callbackAdress={(value) => {
                                    data.ward = value;
                                }}
                                value={data?.ward}
                            />
                            {errors.ward?.message && <span className=' font-normal text-lsm text-red-300'>{t(errors.ward?.message)}</span>}
                        </div>
                    </div>
                    <div className="flex flex-row space-x-2 mb-2">
                        <div className="w-[130px] flex flex-none justify-end">
                            <span className='text-md text-black'>{t('address')}:</span>
                        </div>
                        <div className="w-full flex flex-col">
                            <Controller
                                control={control}
                                name={"address"}
                                render={({ field: { onChange, onBlur, value } }) => {
                                    return <InputEditing
                                        placeholder={t('address_placeholder') || ''}
                                        value={value}
                                        onChange={onChange}
                                    />
                                }}
                            />
                            {errors.address?.message && <span className=' font-normal text-lsm text-red-300'>{t(errors.address?.message)}</span>}
                        </div>
                    </div>
                    <div className='w-full space-y-[2px]'>
                        <div className='w-[130px] flex flex-row flex-none justify-end'>
                            <span className='font-normal'>{t('desc')}:</span>
                        </div>
                        <div className='w-full pl-[78px] flex flex-col space-y-[10px]'>
                            <textarea
                                className='border border-gray-200 w-full h-20 px-3 py-[10px] resize-none focus:outline-none'
                                placeholder={t('desc_placeholder') || ''}
                                value={data.description}
                                onChange={(note) => { data.description = note.target.value }}
                            />
                            <CheckBox primary
                                onChange={() => data.is_default = !data?.is_default}
                                checked={data?.is_default}
                                label={t('set_warehouse_default') || ''}
                            />
                        </div>
                    </div>
                </div>
                <div className='w-1/2 flex flex-col justify-center items-center'>
                    {isCreate && <UploadSingleImage
                        image={data.image}
                        onChangeImage={(e) => {
                            readFile(e)
                        }}
                        imageSizeLabel="[16:9]"
                        width={320}
                        height={160}
                        id={data.image_ids?.length! > 0 ? data.image_ids![0] : undefined}
                        className='w-[320px] h-[160px] text-lsm'
                    />}

                    <div className='w-[320px]'>
                        <div className="flex flex-row space-x-[14px] pt-[14px]">
                            <span className='text-md text-gray-900'>{t('status')}:</span>
                            <RadioGroup
                                data={[
                                    {
                                        label: t('unactive'),
                                        value: 0
                                    },
                                    {
                                        label: t('active2'),
                                        value: 1
                                    }
                                ]}
                                value={data?.is_active}
                                className='text-md text-gray-900'
                                onChange={(value) => { data.is_active = value }}
                            />

                        </div>
                    </div>
                </div>
            </div>
            <div className='w-full px-3 py-[10px] flex flex-row justify-end border-t border-b border-gray-100'>
                <div className='flex flex-row space-x-2'>
                    <ButtonBase label={t('cancel') || ''} onClick={onClose} size='xs' />
                    <ButtonBase
                        iconLeft='add-outline'
                        label={itemUpdate ? t('update')! : t('save')!}
                        template='ActionBlue'
                        size='xs'
                        onClick={itemUpdate ? onUpdateData : onAddNew}
                    />
                </div>
            </div>
        </div>
    );
});
