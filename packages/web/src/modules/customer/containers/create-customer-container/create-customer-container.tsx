import { classValidatorResolver } from '@hookform/resolvers/class-validator';
import { Controller, useForm } from 'core-common';
import { GENDER_TYPE, LANGAUGE_TYPE } from 'core-model';
import { CreateCustomerObject, CreateCustomerProvider, CustomerContextType, useCreateCustomerContext } from 'core-modules';
import { observer } from 'mobx-react';
import moment from 'moment';
import { useContext, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { ButtonBase, DatePickerAnt, RadioGroup, Toast, WapperFocus } from 'web-components';
import { InputLabel } from '../../../../based/components/custom/input-label';
interface IProps {
    context: any;
}

export const CreateCustomerContainer = observer((props: IProps) => {
    return (
        <CreateCustomerProvider>
            <StaffCreate context={props.context} />
        </CreateCustomerProvider>
    );
});

const resolver = classValidatorResolver(CreateCustomerObject)

const StaffCreate = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('customer', { keyPrefix: 'create_customer' });
    const { setCreate, onRefresh, itemUpdate, setItemUpdate } = useContext(props.context) as CustomerContextType;
    const { data, onSubmit, initDataUpdate, onUpdate, onClear } = useCreateCustomerContext();
    const {
        register,
        handleSubmit,
        control,
        reset,
        check,
        formState: { errors },
        clearError
    } = useForm<CreateCustomerObject>({
        defaultData: data,
        resolver,
        validateOnBlur: true,
        onDataStatus: (validated: boolean) => {
            // runInAction(() => {
            //   props.data.validators_1 = validated
            // })
        }
    })

    useMemo(async () => {
        if (!itemUpdate) return;
        await initDataUpdate(itemUpdate);
    }, [itemUpdate])

    const onClose = () => {
        onClear()
        setItemUpdate(undefined)
        setCreate(false)
    }

    const onSubmitCustomer = async () => {
        try {
            let isCheck = await check();
            if (!isCheck) {
                console.log('errors', errors)
                return;
            }

            console.log('data', data);
            console.log('itemUpdate', itemUpdate)
            let res;
            if (itemUpdate) {
                res = await onUpdate();
            } else {
                res = await onSubmit();
            }
            if (res.status) {
                Toast(t(res.message), 'success');
                setCreate(false)
                setItemUpdate(undefined)
                onRefresh();
            } else {
                Toast(res.message, 'error');
            }
        }
        catch (e) {
            console.log('eee', e)
        }
    };

    const dataRadioCustomerType = [
        {
            value: 0,
            label: t('personal')
        },
        {
            value: 1,
            label: t('business')
        }
    ];
    const dataRadioGenderStaff = [
        {
            value: GENDER_TYPE.MALE,
            label: t('male')
        },
        {
            value: GENDER_TYPE.FEAMALE,
            label: t('female')
        },
        {
            value: GENDER_TYPE.OTHER,
            label: t('other')
        },
    ];
    const dataRadioLanguageStaff = [
        {
            value: LANGAUGE_TYPE.VIETNAMESE,
            label: t('vietnamese'),
        },
        {
            value: LANGAUGE_TYPE.JAPANESE,
            label: t('japanese'),
        }
    ];
    return (
        <div className='w-full'>
            <div className='w-full px-3 py-[14px] border-b border-gray-100'>
                <span className='font-medium text-llg'>{itemUpdate ? t('update_customer') : t('title')}</span>
            </div>
            <div className='w-full  pl-[100px]'>
                <div className='w-1/3 space-y-2 pt-[11px] pb-[6px]'>
                    <WapperFocus className='h-full flex' isFocus={errors.fullname?.errorFocus}>
                        <Controller
                            errorFocus={1}
                            control={control}
                            name={"fullname"}
                            render={({ field: { onChange, onBlur, value } }) => {
                                return <InputLabel
                                    labelClassName='w-[150px] flex-none flex flex-row justify-end'
                                    label={t('name')}
                                    placeholder={t('enter_name')}
                                    size='large'
                                    value={value}
                                    onChange={onChange}
                                    error={errors.fullname?.message ? t(errors.fullname?.message)! : undefined}
                                />

                            }}
                        />
                    </WapperFocus>
                    <div className='w-full space-y-[2px]'>
                        <WapperFocus className='h-full flex' isFocus={errors.email?.errorFocus}>
                            <Controller
                                errorFocus={2}
                                control={control}
                                name={"email"}
                                render={({ field: { onChange, onBlur, value } }) => {
                                    return <InputLabel
                                        labelClassName='w-[150px] flex-none flex flex-row justify-end'
                                        label={t('email')}
                                        placeholder={t('enter_email')}
                                        size='medium'
                                        value={value}
                                        onChange={onChange}
                                        error={errors.email?.message ? t(errors.email?.message)! : undefined}
                                    />
                                }}
                            />
                        </WapperFocus>
                        <WapperFocus className='h-full flex' isFocus={errors.phone_number?.errorFocus}>
                            <Controller
                                errorFocus={3}
                                control={control}
                                name={"phone_number"}
                                render={({ field: { onChange, onBlur, value } }) => {
                                    return <InputLabel
                                        label={t('phone')}
                                        placeholder={t('enter_phone')}
                                        size='medium'
                                        labelClassName='w-[150px] flex-none flex flex-row justify-end'
                                        value={value}
                                        onChange={onChange}
                                        error={errors.phone_number?.message ? t(errors.phone_number?.message)! : undefined}
                                    />
                                }}
                            />
                        </WapperFocus>
                        <div className='w-full flex flex-row items-center'>
                            <div className=' w-[150px] flex-none flex flex-row justify-end'>
                                <span className='font-normal'>{t('type_customer')}:</span>
                            </div>
                            <RadioGroup
                                className='w-full'
                                data={dataRadioCustomerType}
                                value={data.type}
                                onChange={(value) => (data.type = value)}
                            />
                        </div>
                        {data.type === 1 &&
                            <>
                                <WapperFocus className='h-full flex' isFocus={errors.company_name?.errorFocus}>
                                    <Controller
                                        errorFocus={3}
                                        control={control}
                                        name={"company_name"}
                                        render={({ field: { onChange, onBlur, value } }) => {
                                            return <InputLabel
                                                label={t('company_name')}
                                                placeholder={t('enter_company_name')}
                                                labelClassName='w-[150px] flex-none flex flex-row justify-end'
                                                size='medium'
                                                value={value}
                                                onChange={onChange}
                                                error={errors.company_name?.message ? t(errors.company_name?.message)! : undefined}
                                            />
                                        }}
                                    />
                                </WapperFocus>
                                <WapperFocus className='h-full flex' isFocus={errors.business_code?.errorFocus}>
                                    <Controller
                                        errorFocus={3}
                                        control={control}
                                        name={"business_code"}
                                        render={({ field: { onChange, onBlur, value } }) => {
                                            return <InputLabel
                                                label={t('business_code')}
                                                labelClassName='w-[150px] flex-none flex flex-row justify-end'
                                                placeholder={t('enter_business_code')}
                                                size='medium'
                                                value={value}
                                                onChange={onChange}
                                                error={errors.business_code?.message ? t(errors.business_code?.message)! : undefined}
                                            />
                                        }}
                                    />
                                </WapperFocus>
                                <WapperFocus className='h-full flex' isFocus={errors.company_address?.errorFocus}>
                                    <Controller
                                        errorFocus={3}
                                        control={control}
                                        name={"company_address"}
                                        render={({ field: { onChange, onBlur, value } }) => {
                                            return <InputLabel
                                                label={t('company_address')}
                                                placeholder={t('enter_company_address')}
                                                labelClassName='w-[150px] flex-none flex flex-row justify-end'
                                                size='medium'
                                                value={value}
                                                onChange={onChange}
                                                error={errors.company_address?.message ? t(errors.company_address?.message)! : undefined}
                                            />
                                        }}
                                    />
                                </WapperFocus>
                                <WapperFocus className='h-full flex' isFocus={errors.company_phone_number?.errorFocus}>
                                    <Controller
                                        errorFocus={3}
                                        control={control}
                                        name={"company_phone_number"}
                                        render={({ field: { onChange, onBlur, value } }) => {
                                            return <InputLabel
                                                label={t('company_phone')}
                                                placeholder={t('enter_company_phone')}
                                                labelClassName='w-[150px] flex-none flex flex-row justify-end'
                                                size='medium'
                                                value={value}
                                                onChange={onChange}
                                                error={errors.company_phone_number?.message ? t(errors.company_phone_number?.message)! : undefined}
                                            />
                                        }}
                                    />
                                </WapperFocus>
                                <WapperFocus className='h-full flex' isFocus={errors.company_email?.errorFocus}>
                                    <Controller
                                        errorFocus={3}
                                        control={control}
                                        name={"company_email"}
                                        render={({ field: { onChange, onBlur, value } }) => {
                                            return <InputLabel
                                                label={t('company_email')}
                                                placeholder={t('enter_company_email')}
                                                size='medium'
                                                labelClassName='w-[150px] flex-none flex flex-row justify-end'
                                                value={value}
                                                onChange={onChange}
                                                error={errors.company_email?.message ? t(errors.company_email?.message)! : undefined}
                                            />
                                        }}
                                    />
                                </WapperFocus>

                            </>
                        }
                        <WapperFocus className='h-full flex flex-row' isFocus={errors.dob?.errorFocus}>
                            <div className='w-[150px] flex-none flex justify-end'>
                                <span>{t("dob")}:</span>
                            </div>
                            <Controller
                                errorFocus={4}
                                control={control}
                                name={"dob"}
                                render={({ field: { onChange, onBlur, value } }) => {
                                    console.log('value', value)
                                    return <DatePickerAnt
                                        maximumDate={moment()}
                                        format={'DD/MM/YYYY'}
                                        value={value ? moment(value, 'YYYY-MM-DD') : undefined}
                                        placeholder={t('enter_birth_day')!}
                                        onChange={(value) => {
                                            onChange(moment(value).format('YYYY-MM-DD'));
                                        }}
                                        className='placeholder-gray-400'
                                    />
                                }}
                            />
                        </WapperFocus>
                    </div>

                    <div className='w-full flex flex-row items-center'>
                        <div className=' w-[150px] flex-none flex flex-row justify-end'>
                            <span className='font-normal'>{t('gender')}:</span>
                        </div>
                        <RadioGroup
                            className='w-full'
                            data={dataRadioGenderStaff}
                            value={data.gender}
                            onChange={(value) => (data.gender = value)}
                        />
                    </div>
                    <div className='w-full flex flex-row items-center'>
                        <div className=' w-[150px] flex-none flex flex-row justify-end'>
                            <span className='font-normal'>{t('language')}:</span>
                        </div>
                        <RadioGroup
                            className='w-full'
                            data={dataRadioLanguageStaff}
                            value={data.language}
                            onChange={(value) => (data.language = value)}
                        />
                    </div>
                    <div className='w-full flex flex-row space-x-1'>
                        <div className=' w-[150px] flex-none flex flex-row justify-end'>
                            <span className='font-normal'>{t('note')}:</span>
                        </div>
                        <textarea
                            className='border p-2 w-full rounded focus:outline-none bg-transparent focus:ring-2 
                            focus:ring-transparent'
                            placeholder={t('enter_note')!}
                            value={data.note}
                            onChange={(e) => data.note = e.target.value}
                        />

                    </div>
                </div>
            </div>
            <div className='w-full flex flex-row justify-end items-center px-3 py-[10px] space-x-2 border-t border-b border-gray-100'>
                <ButtonBase label={t('cancel')!}
                    size='xs'
                    type='button'
                    onClick={onClose}
                />
                <ButtonBase
                    label={data.id ? t('update') || '' : t('add_new') || ''}
                    iconLeft='save-outline'
                    size='xs'
                    type='button'
                    template='ActionBlue'
                    onClick={onSubmitCustomer}
                />
            </div>
        </div>
    );
});
