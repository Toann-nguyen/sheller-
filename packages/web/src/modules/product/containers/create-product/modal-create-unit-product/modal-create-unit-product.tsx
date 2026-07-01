import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { Controller, useForm } from "core-common";
import { useCreateProductContext, useCreateProductSettingPriceContext } from "core-modules";
import { CreateNewUnitObject, CreateNewUnitProduct } from "core-server";
import { cacheService } from "core-service";
import { observer } from "mobx-react";
import { useCallback } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { ButtonBase, CheckBox, IconBase, InputEditing, RadioGroup, Toast, WapperFocus } from "web-components";

interface IProps {
    onCloseModal: (value: boolean) => void;
    is_setting_price?: boolean;
}

const resolver = classValidatorResolver(CreateNewUnitObject)

export const ModalCreateUnitProduct = observer(({ onCloseModal, is_setting_price }: IProps) => {
    const [t, i18n, ready] = useTranslation('product', { keyPrefix: 'modal_create_units' });
    const { data, onCreateNewUnit } = is_setting_price ? useCreateProductSettingPriceContext() : useCreateProductContext();

    let {
        register,
        handleSubmit,
        control,
        reset,
        check,
        clearError,
        formState: { errors }
    } = useForm<CreateNewUnitObject>({
        defaultData: data?.create_unit,
        resolver,
        validateOnBlur: true,
        onDataStatus: (validated: boolean) => {
        }
    })

    const onCheck = useCallback(async () => {
        return check();
    }, [check]);

    const onSubmit = async () => {
        let checkLabel = await onCheck()

        if (checkLabel) {
            clearError();
            let res = await onCreateNewUnit();
            if (res.status) {
                Toast(t('create_success'), 'success');
                onCloseModal(false);
                onClear()
                cacheService.getUnit();
            } else {
                Toast(res.message, 'error');
            }
        }
    }

    const onClear = () => {
        data.create_unit = new CreateNewUnitProduct()
    }

    return (
        <div className='flex flex-col justify-between'>
            <div className='flex-none h-[44px] w-full'>
                <div className='flex flex-row justify-between items-center h-full w-full border-b-[1px] px-4 border-gray-100'>
                    <span className='text-llg text-black font-medium'>{t('title')}</span>
                    <button onClick={() => {
                        onCloseModal(false)
                        onClear()
                    }}
                    >
                        <IconBase icon='close-outline' size={20} color={Colors.black} />
                    </button>
                </div>
            </div>
            <div className='w-full py-4 flex flex-col space-y-2 flex-none overflow-y-auto'>
                <div className="flex flex-row items-start space-x-2">
                    <div className="w-[150px] flex flex-none justify-end">
                        <span className="flex flex-none text-llg font-medium text-black">{t('name')}: </span>
                    </div>
                    <div className="w-[350px] flex flex-col space-y-1 pr-4">
                        <WapperFocus className='w-full' isFocus={errors.name?.errorFocus}>
                            <Controller
                                errorFocus={1}
                                control={control}
                                name={"name"}
                                render={({ field: { onChange, onBlur, value } }) => {
                                    return <InputEditing
                                        className="placeholder:text-llg placeholder:font-medium placeholder:text-gray-500"
                                        placeholder={t('placeholder') || ''}
                                        onChange={(value) => onChange(value)}
                                        value={value}
                                    />
                                }}
                            />
                        </WapperFocus>
                        {errors.name?.message && <span className=' font-normal text-lsm text-red-300'>{t(errors.name?.message)}</span>}
                    </div>
                </div>
                <div className="flex flex-row items-start space-x-2">
                    <div className="w-[150px] flex flex-none justify-end">
                        <span className="flex flex-none text-lmd text-black">{t('status')}: </span>
                    </div>
                    <div className="flex flex-col space-y-1">
                        <WapperFocus className='w-full' isFocus={errors.is_active?.errorFocus}>
                            <Controller
                                errorFocus={2}
                                control={control}
                                name={"is_active"}
                                render={({ field: { onChange, onBlur, value } }) => {
                                    return <RadioGroup
                                        data={[
                                            {
                                                label: t('active'),
                                                value: 1
                                            },
                                            {
                                                label: t('unactive'),
                                                value: 0
                                            }
                                        ]}
                                        value={value}
                                        className='text-md text-black'
                                        onChange={onChange}
                                    />
                                }}
                            />
                        </WapperFocus>
                        {errors.is_active?.message && <span className=' font-normal text-lsm text-red-300'>{t(errors.is_active?.message)}</span>}
                    </div>
                </div>
                <div className="flex flex-row items-start space-x-2">
                    <div className="w-[150px] flex flex-none justify-end">
                        <span className="flex flex-none text-lmd text-black">{t('product_type')}: </span>
                    </div>
                    <div className="flex flex-col space-y-1">
                        <RadioGroup
                            data={[
                                {
                                    label: t('type1'),
                                    value: 1
                                },
                                {
                                    label: t('type2'),
                                    value: 0
                                }
                            ]}
                            value={data?.create_unit?.is_service}
                            className='text-md text-black'
                            onChange={(value) => data.create_unit!.is_service = value}
                        />
                    </div>
                </div>
                <div className="flex flex-col items-start">
                    <div className="w-[150px] flex flex-none justify-end mb-1">
                        <span className="flex flex-none text-lmd text-black">{t('note')}: </span>
                    </div>
                    <div className="pl-[100px] pr-4">
                        <textarea className="focus:outline-none w-[400px] h-[120px] placeholder:text-md placeholder:text-gray-500 px-3 py-[10px] border border-gray-200"
                            placeholder={t('note_placeholder') || ''}
                            onChange={(e) => data!.create_unit!.description = e.target.value}
                            value={data?.create_unit?.description}
                            style={{ resize: 'none' }}
                        ></textarea>
                    </div>
                </div>
                <div className="w-full px-4 flex flex-row space-x-1">
                    <CheckBox primary
                        onChange={() => data.create_unit!.is_default = !data?.create_unit?.is_default}
                        checked={data?.create_unit?.is_default}
                        label={t('label') || ''}
                    />
                </div>
            </div>
            <div className='flex-none h-[52px] w-full flex items-center justify-end space-x-2 px-4 border-t-[1px] border-gray-100'>
                <ButtonBase label={t('cancel') || ''} size='xs' onClick={() => {
                    onCloseModal(false)
                    onClear()
                }}
                />
                <ButtonBase
                    template='ActionBlueOutline'
                    size='xs'
                    label={t('complete') || ''}
                    onClick={onSubmit}
                />
            </div>
        </div>
    );
})
