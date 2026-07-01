import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { Controller, useForm } from 'core-common';
import { CreateShippingPartnerObject, ShippingPartnerContextType, UploadFileCase, useCreateShippingPartnerContext } from "core-modules";
import { ImagesProductModel } from "core-server";
import { observer } from "mobx-react";
import { useCallback, useContext, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { v4 } from "uuid";
import { uploadProcessService } from "web-common";
import { ButtonBase, InputLabel, RadioGroup, Toast, UploadSingleImage } from "web-components";
interface IProps {
    context: any
}
const resolver = classValidatorResolver(CreateShippingPartnerObject)
export const CreateShippingPartner = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation("shipping", { keyPrefix: "_shipping_partner" })
    const { setCreate, onRefresh, itemUpdate, setItemUpdate, isCreate } = useContext(props.context) as ShippingPartnerContextType;
    const { data, onSubmit, onClear, onUpdate } = useCreateShippingPartnerContext();

    const { control, check, reset, formState: { errors }, clearError } = useForm<CreateShippingPartnerObject>({
        defaultData: data,
        validateOnBlur: true,
        resolver

    })
    const onClose = () => {
        onClear();
        setItemUpdate(undefined);
        setCreate(false);
        clearError();
    }
    const onCheck = useCallback(async () => {
        return check();
    }, [check]);

    const onSubmitData = async () => {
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
        if (!await onCheck()) {
            return;
        }

        let res = await onUpdate();
        if (res.status) {
            Toast(t('update_success'), 'success')
            onClose()
            onRefresh()
        } else {
            Toast(res.message, 'error')
        }
    };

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

    useEffect(() => {
        reset(data)
    }, [data])


    return (
        <div className="w-full">
            <div className="flex justify-between items-center border-b py-3 px-3">
                <span className="font-medium text-llg">{t("title_create")}</span>
            </div>
            <div className='w-full flex flex-row  py-2 px-3'>
                <div className='w-1/2 pt-2 pb-4 pr-4 space-y-1'>
                    <Controller
                        control={control}
                        name="name"
                        render={({ field: { onChange, value } }) => {
                            return <InputLabel
                                label={t('abbreviations')}
                                placeholder={t('abbreviations_placeholder')}
                                size='large'
                                value={value}
                                error={errors.name?.message ? t(errors.name.message)! : undefined}
                                onChange={onChange}
                            />

                        }}
                    />
                    <Controller
                        control={control}
                        name="owner_name"
                        render={({ field: { onChange, value } }) => {
                            return <InputLabel
                                label={t('name')}
                                placeholder={t('name_placeholder')}
                                size='medium'
                                value={value}
                                error={errors.owner_name?.message ? t(errors.owner_name?.message)! : undefined}
                                onChange={onChange}
                            />

                        }}
                    />

                    <Controller
                        control={control}
                        name="business_code"
                        render={({ field: { onChange, value } }) => {
                            return <InputLabel
                                label={t('business_code')}
                                placeholder={t('business_code_placeholder')}
                                size='medium'
                                value={value}
                                error={errors.business_code?.message ? t(errors.business_code.message)! : undefined}
                                onChange={onChange}
                            />

                        }}
                    />
                    <Controller
                        control={control}
                        name="tax_code"
                        render={({ field: { onChange, value } }) => {
                            return <InputLabel
                                label={t('tax_code')}
                                placeholder={t('mst_placeholder')}
                                size='medium'
                                value={value}
                                error={errors.tax_code?.message ? t(errors.tax_code.message)! : undefined}
                                onChange={onChange}
                            />

                        }}
                    />

                    <Controller
                        control={control}
                        name="contact_name"
                        render={({ field: { onChange, value } }) => {
                            return <InputLabel
                                label={t('deliverer')}
                                placeholder={t('deliverer_placeholder')}
                                size='medium'
                                value={value}
                                error={errors.contact_name?.message ? t(errors.contact_name.message)! : undefined}
                                onChange={onChange}
                            />

                        }}
                    />

                    <Controller
                        control={control}
                        name="phone_number"
                        render={({ field: { onChange, value } }) => {
                            return <InputLabel
                                label={t('phone')}
                                placeholder={t('phone_placeholder')}
                                size='medium'
                                value={value}
                                error={errors.phone_number?.message ? t(errors.phone_number?.message)! : undefined}
                                onChange={onChange}
                            />
                        }}
                    />

                    <Controller
                        control={control}
                        name="email"
                        render={({ field: { onChange, value } }) => {
                            return <InputLabel
                                label={t('email')}
                                placeholder={t('email_placeholder')}
                                size='medium'
                                value={value}
                                error={errors.email?.message ? t(errors.email.message)! : undefined}
                                onChange={onChange}
                            />
                        }}
                    />

                    <Controller
                        control={control}
                        name="address"
                        render={({ field: { onChange, value } }) => {
                            return <InputLabel
                                label={t('adress')}
                                placeholder={t('adress_placeholder')}
                                size='medium'
                                value={value}
                                error={errors.address?.message ? t(errors.address.message)! : undefined}
                                onChange={onChange}
                            />
                        }}
                    />

                    <div className="flex pl-[69px]">
                        <span>{t("status")}: </span>
                        <RadioGroup
                            data={[
                                {
                                    label: t('integrated'),
                                    value: 0
                                },
                                {
                                    label: t('not_integrated_yet'),
                                    value: 1
                                }
                            ]}
                            value={data.is_integrated == undefined ? 1 : data.is_integrated}
                            onChange={(value) => { data.is_integrated = value }}
                            disabled
                        />
                    </div>
                </div>
                <div className='w-1/2 flex justify-center items-center '>
                    <div className="">
                        {isCreate &&
                            <UploadSingleImage
                                image={data?.image}
                                onChangeImage={(e) => {
                                    readFile(e)
                                }}
                                id={data?.image_ids && data?.image_ids[0]}
                                imageSizeLabel="[16:9]"
                                width={200}
                                height={112}
                                className='w-[200x] h-[112px] text-lxs px-2 '
                            />
                        }
                    </div>
                </div>
            </div>
            <div className="flex justify-end space-x-2 py-2.5 px-3 border ">
                <ButtonBase label={t("button_cancel")!} template="ActionBase" onClick={() => { onClose() }} size="xs" />
                <ButtonBase label={itemUpdate ? t("edit")! : t("create_new")!} iconLeft="delivery-outline" onClick={() => { itemUpdate ? onUpdateData() : onSubmitData() }} template="ActionBlueOutline" size="xs" />
            </div>
        </div>
    )

})