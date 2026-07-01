import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { Controller, useForm } from "core-common";
import { IS_SHIPPING_PARTNER } from "core-model";
import { useCreateProfileOaContext, useManagementProfileOAContext } from "core-modules";
import { ValidateNewProfileObject } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { useCallback, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { hideLoading, showLoading } from "web-common";
import { ButtonBase, DatePickerAnt, InputEditing, RadioGroup, Toast } from "web-components";
import { UploadFile } from "../../components/profile-OA/upload-file";
interface IProps {
}
const resolver = classValidatorResolver(ValidateNewProfileObject)

export const CreateNewProfileOA = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('chat', { keyPrefix: "profile_OA" });
    const { onRefresh, isCreateOrUpdate, itemUpdate, setCreateOrUpdate } = useManagementProfileOAContext()
    const { data, files, onSubmit, onClear } = useCreateProfileOaContext();
    let {
        register,
        handleSubmit,
        control,
        reset,
        check,
        clearError,
        formState: { errors }
    } = useForm<ValidateNewProfileObject>({
        defaultData: data,
        resolver,
        validateOnBlur: true,
        onDataStatus: (validated: boolean) => {
        }
    })

    useEffect(() => {
        reset(data)
    }, [data])

    const onClose = () => {
        onClear();
        clearError()
        setCreateOrUpdate(undefined);
    }

    const checkUseUploadFile = async () => {
        let isCheck = true
        files.err_business_certificate = undefined
        files.err_card_id_back = undefined
        files.err_card_id_font = undefined
        if (!Boolean(files.business_certificate)) {
            isCheck = false
            files.err_business_certificate = "err_business_certificate"
        }
        if (!Boolean(files.card_id_font)) {
            isCheck = false
            files.err_card_id_font = "err_card_id_font"
        }
        if (!Boolean(files.card_id_back)) {
            isCheck = false
            files.err_card_id_back = "err_card_id_back"
        }
        return isCheck
    }

    const onCheck = useCallback(async () => {
        return check();
    }, [check]);

    const onSubmitData = async () => {
        try {
            let check1 = await onCheck()
            let check2 = await checkUseUploadFile()
            showLoading()
            if (check1 && check2) {
                let res = await onSubmit();
                console.log(res, 'res')
                if (res.status) {
                    Toast(t(res.message), 'success')
                    onClose()
                    onRefresh()
                } else {
                    Toast(res.message, 'error')
                }
            }
            hideLoading();
        } catch (error) {
            console.log(error, 'e')
        }
    };
    return (
        <div className="w-full">
            <div className="flex justify-between items-center border-b py-3 px-3">
                <span className="font-medium text-llg">{t("profile_OA")}</span>
            </div>
            <div className='w-full flex flex-col p-3 space-y-3 border-b border-gray-100'>
                <span className="text-llg font-medium">{t("account_info")}</span>
                <div className="flex flex-col space-y-2">
                    <div className="flex flex-row w-full space-x-1">
                        <span className="text-md font-medium w-[100px] text-right">OA ID:</span>
                        <div className="basis-2/4 flex flex-col">
                            <Controller
                                control={control}
                                name="OA_id_card"
                                render={({ field: { onChange, onBlur, value } }) => {
                                    return <InputEditing
                                        placeholder={t("enter_id")!}
                                        value={value}
                                        onChange={(text) => {
                                            console.log(text, "rext")
                                            onChange((text))
                                        }
                                        }
                                    />
                                }}
                            />
                            {errors.OA_id_card?.message && <span className=' font-normal text-lsm text-red-300'>{t(errors.OA_id_card?.message)}</span>}
                        </div>
                    </div>
                    <div className="flex flex-row w-full space-x-1">
                        <span className="text-md font-medium w-[100px] text-right">{t("link_oa")}:</span>
                        <div className="basis-2/4 flex flex-col">
                            <Controller
                                control={control}
                                name="link_OA"
                                render={({ field: { onChange, onBlur, value } }) => {
                                    return <InputEditing
                                        placeholder={t("enter_link")!}
                                        value={value}
                                        onChange={(text) => onChange(text)}
                                    />
                                }}
                            />
                            {errors.link_OA?.message && <span className=' font-normal text-lsm text-red-300'>{t(errors.link_OA?.message)}</span>}
                        </div>
                    </div>
                    <div className="flex flex-row w-full space-x-1">
                        <span className="text-md font-medium w-[100px] text-right">{t("catalog")}:</span>
                        <div className="basis-2/4 flex flex-col">
                            <Controller
                                control={control}
                                name="catalog"
                                render={({ field: { onChange, onBlur, value } }) => {
                                    return <InputEditing
                                        placeholder={t("enter_catalog")!}
                                        value={value}
                                        onChange={(text) => onChange(text)}
                                    />
                                }}
                            />
                            {errors.catalog?.message && <span className=' font-normal text-lsm text-red-300'>{t(errors.catalog?.message)}</span>}
                        </div>
                    </div>
                </div>
            </div>
            <div className='w-full flex flex-col space-y-3 p-3 border-b border-gray-100'>
                <span className="text-llg font-medium">{t("admin_info")}</span>
                <div className="flex flex-col space-y-2">
                    <div className="flex flex-row w-full space-x-1">
                        <span className="text-md font-medium w-[100px] text-right">{t("full_name")}:</span>
                        <div className="basis-2/4 flex flex-col">
                            <Controller
                                control={control}
                                name="fullName"
                                render={({ field: { onChange, onBlur, value } }) => {
                                    return <InputEditing
                                        placeholder={t("enter_fullname")!}
                                        value={value}
                                        onChange={(text) => onChange(text)}
                                    />
                                }}
                            />
                            {errors.fullName?.message && <span className=' font-normal text-lsm text-red-300'>{t(errors.fullName?.message)}</span>}
                        </div>
                    </div>
                    <div className="flex flex-row w-full space-x-1">
                        <span className="text-md font-medium w-[100px] text-right">SDT:</span>
                        <div className="basis-2/4 flex flex-col">
                            <Controller
                                control={control}
                                name="phone_number"
                                render={({ field: { onChange, onBlur, value } }) => {
                                    return <InputEditing
                                        placeholder={t("enter_phone_number")!}
                                        value={value}
                                        onChange={(text) => onChange(text)}
                                    />
                                }}
                            />
                            {errors.phone_number?.message && <span className=' font-normal text-lsm text-red-300'>{t(errors.phone_number?.message)}</span>}
                        </div>
                    </div>
                    <div className="flex flex-row w-full space-x-1">
                        <span className="text-md font-medium w-[100px] text-right">{t("date_of_birth")}:</span>
                        <div className="flex flex-col">
                            <Controller
                                control={control}
                                name="date_of_birth"
                                render={({ field: { onChange, onBlur, value } }) => {
                                    return <DatePickerAnt
                                        placeholder={'dd/mm/yyyy'}
                                        format='DD/MM/YYYY'
                                        value={value ? moment(value, "YYYY-MM-DD HH:mm:ss") : undefined}
                                        onChange={(date) => {
                                            onChange(date?.toISOString())
                                        }}
                                        minimumDate={moment().startOf('date')}
                                        className="p-0 w-full"
                                    />
                                }}
                            />
                            {errors.date_of_birth?.message && <span className=' font-normal text-lsm text-red-300'>{t(errors.date_of_birth?.message)}</span>}
                        </div>
                    </div>
                    <div className="flex flex-row w-full space-x-1">
                        <span className="text-md font-medium w-[100px] text-right">{t("is_shipping_partner")}:</span>
                        <div className="basis-2/4">
                            <RadioGroup
                                primary
                                data={[{ value: IS_SHIPPING_PARTNER.YES, label: t('yes') }, { value: IS_SHIPPING_PARTNER.NO, label: t('no'), }]}
                                value={data.is_shipping_partner}
                            />
                        </div>
                    </div>
                </div>
            </div>
            <div className='w-full flex flex-col p-3 space-y-3 border-b border-gray-100'>
                <span className="text-llg font-medium">{t("authentic_documents")}</span>
                <div className="flex flex-col">
                    <div className="flex flex-col w-full">
                        <div className="flex flex-row w-full space-x-1 py-1 items-center hover:bg-gray-50">
                            <span className="text-md flex-none font-medium">{t("business_certificate")}:</span>
                            <div className="w-full"                        >
                                <UploadFile
                                    filePath={files.business_certificate?.filePath}
                                    mutipleSelect={false}
                                    fileId={files.business_certificate?.fileId}
                                    filename={files.business_certificate?.name}
                                    onChange={(fileOa) => files.business_certificate = fileOa}
                                    value={files.business_certificate} />
                            </div>
                        </div>
                        {files.err_business_certificate && <span className=' font-normal text-lsm text-red-300'>{t(files.err_business_certificate)}</span>}
                    </div>
                    <div className="flex flex-col w-full">
                        <div className="flex flex-row w-full space-x-1 py-1 items-center hover:bg-gray-50">
                            <span className="text-md flex-none font-medium">{t("font_of_id_card")}:</span>
                            <div className="w-full"                        >
                                <UploadFile
                                    filePath={files.card_id_font?.filePath}
                                    mutipleSelect={false}
                                    fileId={files.card_id_font?.fileId}
                                    filename={files.card_id_font?.name}
                                    onChange={(fileOa) => files.card_id_font = fileOa}
                                    value={files.card_id_font} />
                            </div>
                        </div>
                        {files.err_card_id_font && <span className=' font-normal text-lsm text-red-300'>{t(files.err_card_id_font)}</span>}
                    </div>
                    <div className="flex flex-col w-full">
                        <div className="flex flex-row w-full space-x-1 py-1 items-center hover:bg-gray-50">
                            <span className="text-md flex-none font-medium">{t("back_of_id_card")}:</span>
                            <div className="w-full"                        >
                                <UploadFile
                                    filePath={files.card_id_back?.filePath}
                                    mutipleSelect={false}
                                    fileId={files.card_id_back?.fileId}
                                    filename={files.card_id_back?.name}
                                    onChange={(fileOa) => files.card_id_back = fileOa}
                                    value={files.card_id_back} />
                            </div>
                        </div>
                        {files.err_card_id_back && <span className=' font-normal text-lsm text-red-300'>{t(files.err_card_id_back)}</span>}
                    </div>
                </div>
            </div>
            <div className="flex justify-end space-x-2 py-2.5 px-3 border ">
                <ButtonBase label={t("button_cancel")!} template="ActionBase" onClick={() => { onClose() }} size="xs" />
                {isCreateOrUpdate && itemUpdate?.id ?
                    <ButtonBase label={t("update") || ""} iconLeft="save-outline" onClick={() => { onSubmitData() }} template="ActionBlue" size="xs" />
                    :
                    <ButtonBase label={t("add_new") || ""} iconLeft="save-outline" onClick={() => { onSubmitData() }} template="ActionBlue" size="xs" />
                }
            </div>
        </div>
    )

})