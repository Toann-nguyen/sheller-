import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { Modal } from "antd";
import { Controller, useForm } from "core-common";
import { GENDER_TYPE, LANGAUGE_TYPE, ValidateAddNewCustomerAtPos } from "core-model";
import { usePOSOrderContext } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { forwardRef, useEffect, useImperativeHandle, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { hideLoading, showLoading } from "web-common";
import { ButtonBase, DatePickerAnt, IconBase, InputLabel, RadioGroup, Toast, WapperFocus } from "web-components";
import './modal-add-new-customer.css';

const resolver = classValidatorResolver(ValidateAddNewCustomerAtPos)

export const ModalAddNewCustomer = observer(forwardRef(({ }, ref) => {
    const { t, } = useTranslation("pos");
    const { data, updatePriceFromGroup, onPayment, onAddNewCustomer } = usePOSOrderContext();
    const [closeModal, onCloseModal] = useState(false);
    const [addDetail, setAddDetail] = useState(false)

    const {
        register,
        handleSubmit,
        control,
        reset,
        check,
        formState: { errors },
        clearError
    } = useForm<ValidateAddNewCustomerAtPos>({
        defaultData: data.newCustomer,
        resolver,
        validateOnBlur: true,
        onDataStatus: (validated: boolean) => {
        }
    })

    const dataRadioGender = [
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
    const dataRadioLanguage = [
        {
            value: LANGAUGE_TYPE.VIETNAMESE,
            label: t('vietnames'),
            img: "./images/vietnam.png"
        },
        {
            value: LANGAUGE_TYPE.JAPANESE,
            label: t('japanes'),
            img: './images/japan.png'
        }
    ];

    useImperativeHandle(ref, () => ({
        openModal: () => {
            onCloseModal(true);
        }
    }), []);

    const onClear = () => {
        clearError()
        setAddDetail(false)
    }

    useEffect(() => {
        reset(data.newCustomer)
    }, [data.newCustomer])

    const onSubmitCustomer = async () => {
        try {
            let isCheck = await check();
            if (!isCheck) {
                return;
            }
            showLoading()
            let res = await onAddNewCustomer();
            if (res.status) {
                Toast(res.message || "", 'success');
                onClear()
            } else {
                Toast(res.message || "", 'error');
            }
            hideLoading()
        }
        catch (e) {
            console.log('eee', e)
            hideLoading()
        }
    };

    return (
        <Modal
            closable={false}
            width={600}
            open={closeModal}
            footer={null}
            onCancel={() => {
                onCloseModal(false);
            }}
            className='ant-add-new-customer'
        >
            <div className="w-full flex flex-col">
                <div className="flex justify-between items-center px-3 py-3 border-b">
                    <span className="font-medium text-llg">{t("add_new_customer")}</span>
                    <button className="" onClick={() => { onCloseModal(false) }}>
                        <IconBase icon="close-outline" />
                    </button>
                </div>
                <div className="px-4 py-3 min-h-[152px] flex flex-col gap-1.5 items-start">
                    <WapperFocus className='h-full w-full flex' isFocus={errors.name?.errorFocus}>
                        <Controller
                            errorFocus={1}
                            control={control}
                            name={"name"}
                            render={({ field: { onChange, onBlur, value } }) => {
                                return (
                                    <InputLabel
                                        placeholder={t('enter_name_customer')}
                                        label={t("name_customer")}
                                        value={value}
                                        onChange={onChange}
                                        error={errors.name?.message ? t(errors.name?.message)! : undefined}
                                    />
                                )
                            }}
                        />
                    </WapperFocus>
                    <WapperFocus className='h-full w-full flex' isFocus={errors.phone_number?.errorFocus}>
                        <Controller
                            errorFocus={1}
                            control={control}
                            name={"phone_number"}
                            render={({ field: { onChange, onBlur, value } }) => {
                                return (
                                    <InputLabel
                                        placeholder={t('enter_phone')}
                                        label={t("phone")}
                                        value={value}
                                        onChange={onChange}
                                        error={errors.phone_number?.message ? t(errors.phone_number?.message)! : undefined}
                                    />
                                )
                            }}
                        />
                    </WapperFocus>
                    <InputLabel
                        placeholder={t('enter_email')}
                        label={t("email")}
                        value={data.newCustomer?.email}
                        onChange={((value) => data.newCustomer!.email = value)}
                    />
                    {/* <WapperFocus className='h-full w-full flex' isFocus={errors.email?.errorFocus}>
                        <Controller
                            errorFocus={1}
                            control={control}
                            name={"email"}
                            render={({ field: { onChange, onBlur, value } }) => {
                                return (
                                    <InputLabel
                                        placeholder={t('enter_email')}
                                        label={t("email")}
                                        value={value}
                                        onChange={onChange}
                                        error={errors.email?.message ? t(errors.email?.message)! : undefined}
                                    />
                                )
                            }}
                        />
                    </WapperFocus> */}
                    {addDetail ?
                        <button onClick={() => setAddDetail(false)} className="text-blue-400 text-lxs pl-12 ">
                            <IconBase icon="minas-outline" color={Colors.blue[400]} size={12} />
                            <span className="border-blue-200 border-b"> {t("hidden_detail")}</span>
                        </button> :
                        <button onClick={() => setAddDetail(true)} className="text-blue-400 text-lxs pl-12 ">
                            <IconBase icon="add-outline" color={Colors.blue[400]} size={12} />
                            <span className="border-blue-200 border-b"> {t("add_detail")}</span>
                        </button>}
                    {addDetail &&
                        <div className="w-full flex flex-col gap-1.5">
                            <div className='w-full flex flex-row items-center'>
                                <div className=' w-[130px] flex-none flex flex-row justify-end'>
                                    <span className='font-normal'>{t('birthday')}:</span>
                                </div>
                                <DatePickerAnt
                                    format={'DD/MM/YYYY'}
                                    value={data.newCustomer?.dob ? moment(data.newCustomer?.dob, 'DD/MM/YYYY') : undefined}
                                    placeholder="dd/mm/yyyy"
                                    onChange={(value) => {
                                        data.newCustomer!.dob = moment(value).format('DD/MM/YYYY');
                                    }}
                                />
                            </div>
                            <div className='w-full flex flex-row items-center'>
                                <div className=' w-[130px] flex-none flex flex-row justify-end'>
                                    <span className='font-normal'>{t('gender')}:</span>
                                </div>
                                <RadioGroup
                                    className='w-full'
                                    data={dataRadioGender}
                                    value={data.newCustomer!.gender}
                                    onChange={(value) => (data.newCustomer!.gender = value)}
                                />
                            </div>
                            <div className='w-full flex flex-row items-center'>
                                <div className=' w-[130px] flex-none flex flex-row justify-end'>
                                    <span className='font-normal'>{t('languaes')}:</span>
                                </div>
                                <RadioGroup
                                    className='w-full'
                                    data={dataRadioLanguage}
                                    value={data.newCustomer?.language}
                                    onChange={(value) => (data.newCustomer!.language = value)}
                                />
                            </div>
                            <div className="pl-[93px] "> {t("desc")}: </div>
                            <div className="pl-24 py-2 w-full">
                                <textarea className="w-full h-20 px-2 py-1 border focus:outline-none focus:ring-2 font-normal
                                focus:ring-transparent  text-md 
                                hover:none "
                                    placeholder={t("enter_desc")!} />
                            </div>
                        </div>}
                </div>
                <div className="space-x-2 flex justify-end px-2 py-2 border-t  ">
                    <ButtonBase label={t("cancel")!} size="xs" onClick={() => { onCloseModal(false) }} />
                    <ButtonBase
                        onClick={onSubmitCustomer}
                        template="ActionBlue"
                        label={t("add_new")!}
                        size="xs"
                        iconLeft="complete-outline"
                    />
                </div>
            </div>
        </Modal>
    )


}))