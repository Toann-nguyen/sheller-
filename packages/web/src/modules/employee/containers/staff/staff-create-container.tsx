import { classValidatorResolver } from '@hookform/resolvers/class-validator';
import { Controller, useForm } from 'core-common';
import { CreateStaffContextType, CreateStaffObject, CreateStaffProvider, StaffContextType, UploadFileCase, useCreateStaffContext } from 'core-modules';
import { ImagesProductModel } from 'core-server';
import { observer } from 'mobx-react';
import moment from 'moment';
import React, { useCallback, useContext, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { v4 } from 'uuid';
import { uploadProcessService } from 'web-common';
import { ButtonBase, CollapseExtend, DatePickerAnt, RadioGroup, Toast, UploadAvatarV2, WapperFocus } from 'web-components';
import { InputLabel } from '../../../../based/components/custom/input-label';
import { DropDownLabel } from '../../components/dropdown-label';
import { SettingStaffRoleContainer } from './setting-staff-role-container';
interface IProps {
    context: any;
}

export const StaffCreateContainer = observer((props: IProps) => {
    return (
        <CreateStaffProvider>
            <StaffCreate context={props.context} />
        </CreateStaffProvider>
    );
});

const resolver = classValidatorResolver(CreateStaffObject)

const StaffCreate = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('staff', { keyPrefix: 'create_staff' });
    const { setCreate, onRefresh, itemUpdate, setItemUpdate, isCreate } = useContext(props.context) as StaffContextType;
    const { data, onSubmit, initDataUpdate, onUpdate, onClear } = useCreateStaffContext() as CreateStaffContextType;
    const [openSelectDepartment, setOpenSelectDepartment] = React.useState<boolean>(false);
    const [openSelectPosition, setOpenSelectPosition] = React.useState<boolean>(false);
    const [openSelectDirectManagement, setOpenSelectDirectManagement] = React.useState<boolean>(false);

    const {
        register,
        handleSubmit,
        control,
        reset,
        check,
        formState: { errors }
    } = useForm<CreateStaffObject>({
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


    const onCheck = useCallback(async () => {
        return check();
    }, [check]);

    const onClose = () => {
        setItemUpdate(undefined)
        setCreate(false)
        onClear()
    }

    const onSubmitUser = async () => {
        try {
            let check = await onCheck();
            if (!check) {
                console.log('errors', errors)
                return;
            }

            if (data.roles.length == 0) {
                Toast(t("err_roles"), 'error');
                return;
            }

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


    const dataRadioStatusStaff = [
        {
            value: 0,
            label: t('lock')
        },
        {
            value: 1,
            label: t('active')
        }
    ];
    const dataRadioGenderStaff = [
        {
            value: 1,
            label: t('male')
        },
        {
            value: 2,
            label: t('female')
        }
    ];
    const dataRadioLanguageStaff = [
        {
            value: 1,
            label: t('vietnamese'),
            icon: 'vietnam'
        },
        {
            value: 2,
            label: t('japanese'),
            icon: 'japan'
        }
    ];

    const readFile = (file) => {
        if (file) {
            let item = new ImagesProductModel()
            item.image_link = URL.createObjectURL(file);
            item.id_mapping = v4();
            data.images = item;
            let uc = new UploadFileCase(file, file.name);
            uploadProcessService.doJob(uc, true, item.id_mapping).then(async (resFile) => {
                if (resFile) {
                    item.id = resFile.id;
                }
            })
        }
    }

    return (
        <div className='w-full'>
            <div className='w-full px-3 py-[14px] border-b border-gray-100'>
                <span className='font-medium text-llg'>{t('staff_add_new')}</span>
            </div>
            <div className='w-full flex flex-row'>
                <div className='w-[359px] flex-none space-y-2 flex flex-col items-center pt-[27px]'>
                    {isCreate && <UploadAvatarV2
                        image={data?.image}
                        onChangeImage={(e) => {
                            readFile(e)
                        }}
                        id={data?.avatar_image_id && data?.avatar_image_id}
                        width={100}
                        height={100}
                        className='w-[100px] h-[100px] text-lsm rounded-full'
                    />}


                    <div className='w-full flex flex-row space-x-2 justify-center'>
                        <span className='font-normal'>{t('status')}:</span>
                        <RadioGroup
                            data={dataRadioStatusStaff}
                            value={data.is_active}
                            onChange={(value) => (data.is_active = value)}
                        />
                    </div>
                </div>
                <div className='w-full space-y-[1px] '>
                    <div className='w-1/3 space-y-[6px] pt-[11px] pb-[6px]'>
                        <WapperFocus className='h-full flex' isFocus={errors.fullname?.errorFocus}>
                            <Controller
                                errorFocus={1}
                                control={control}
                                name={"fullname"}
                                render={({ field: { onChange, onBlur, value } }) => {
                                    return <InputLabel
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
                                            value={value}
                                            onChange={onChange}
                                            error={errors.phone_number?.message ? t(errors.phone_number?.message)! : undefined}
                                        />
                                    }}
                                />
                            </WapperFocus>
                            <WapperFocus className='h-full flex' isFocus={errors.username?.errorFocus}>
                                <Controller
                                    errorFocus={4}
                                    control={control}
                                    name={"username"}
                                    render={({ field: { onChange, onBlur, value } }) => {
                                        return <InputLabel
                                            label={t('user_name')}
                                            placeholder={t('enter_user_name')}
                                            size='medium'
                                            value={value}
                                            onChange={onChange}
                                            error={errors.username?.message ? t(errors.username?.message)! : undefined}
                                        />
                                    }}
                                />
                            </WapperFocus>
                            {/* {!itemUpdate && */}
                            <>
                                <WapperFocus className='h-full flex' isFocus={errors.password?.errorFocus}>
                                    <Controller
                                        errorFocus={4}
                                        control={control}
                                        name={"password"}
                                        render={({ field: { onChange, onBlur, value } }) => {
                                            return <InputLabel
                                                label={t('password')}
                                                type='password'
                                                placeholder={t('enter_password')}
                                                size='medium'
                                                value={value}
                                                onChange={onChange}
                                                error={errors.password?.message ? t(errors.password?.message)! : undefined}
                                            />
                                        }}
                                    />
                                </WapperFocus>
                                <WapperFocus className='h-full flex' isFocus={errors.re_password?.errorFocus}>
                                    <Controller
                                        errorFocus={4}
                                        control={control}
                                        name={"re_password"}
                                        render={({ field: { onChange, onBlur, value } }) => {
                                            return <InputLabel
                                                label={t('re_password')}
                                                type='password'
                                                placeholder={t('re_password')}
                                                size='medium'
                                                value={value}
                                                onChange={onChange}
                                                error={errors.re_password?.message ? t(errors.re_password?.message)! : undefined}
                                            />
                                        }}
                                    />
                                </WapperFocus>
                            </>
                            {/* } */}
                        </div>
                    </div>
                    <div className='w-4/5'>
                        <SettingStaffRoleContainer />
                        <div className='w-full p-3 border-t border-b border-gray-50'>
                            <span className='font-medium text-llg text-gray-900'>{t('detail_information_staff')}</span>
                        </div>
                        <div className='w-full py-1 px-3'>
                            <button
                                onClick={() => (data.is_detail = !data.is_detail)}
                                className='font-normal text-3xs underline text-blue-400'
                            >
                                {!data.is_detail ? t('add_detail') : t('hide_detail')}
                            </button>
                        </div>
                    </div>
                    <CollapseExtend isOpen={data.is_detail}>
                        <div className='w-full space-y-3 pb-[9px] relative'>
                            <div className='w-1/3 space-y-[2px]'>
                                <DropDownLabel
                                    label={t('department')}
                                    placeholder={t('select_department')}
                                    value={data.department}
                                    state={openSelectDepartment}
                                    setState={(value) => setOpenSelectDepartment(value)}
                                    type='department'
                                />
                                <DropDownLabel
                                    label={t('position')}
                                    placeholder={t('select_position')}
                                    value={data.position}
                                    state={openSelectPosition}
                                    setState={(value) => setOpenSelectPosition(value)}
                                    type='position'
                                />
                                <DropDownLabel
                                    label={t('direct_management')}
                                    placeholder={t('select_direct_management')}
                                    value={data.direct_manager}
                                    state={openSelectDirectManagement}
                                    setState={(value) => setOpenSelectDirectManagement(value)}
                                    type='lead'
                                />
                            </div>
                            <div className='w-1/3 space-y-[2px]'>
                                <div className='w-full flex flex-row items-center'>
                                    <div className=' w-[130px] flex-none flex flex-row justify-end'>
                                        <span className='font-normal'>{t('birth_day')}:</span>
                                    </div>
                                    <DatePickerAnt
                                        format={'DD/MM/YYYY'}
                                        value={data.dob ? moment(data.dob, 'DD/MM/YYYY') : undefined}
                                        placeholder={t('enter_birth_day')!}
                                        onChange={(value) => {
                                            data.dob = moment(value).format('DD/MM/YYYY');
                                        }}
                                    />
                                </div>
                                <div className='w-full flex flex-row items-center'>
                                    <div className=' w-[130px] flex-none flex flex-row justify-end'>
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
                                    <div className=' w-[130px] flex-none flex flex-row justify-end'>
                                        <span className='font-normal'>{t('language')}:</span>
                                    </div>
                                    <RadioGroup
                                        className='w-full'
                                        data={dataRadioLanguageStaff}
                                        value={data.language}
                                        onChange={(value) => (data.language = value)}
                                    />
                                </div>
                            </div>
                        </div>
                    </CollapseExtend>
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
                    iconLeft='add-outline'
                    size='xs'
                    type='button'
                    template='ActionBlue'
                    onClick={onSubmitUser}
                />
            </div>
        </div>
    );
});
