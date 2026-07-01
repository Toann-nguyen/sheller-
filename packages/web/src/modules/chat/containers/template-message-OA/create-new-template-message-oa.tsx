import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { Controller, useForm } from 'core-common';
import { SETTING_MESSAGE_TEMPLATE_PURPOSE, SETTING_TEMPLATE_TYPE } from "core-model";
import { useCreateMessageTemplateOaContext, useManagementMessageTemplateOAContext } from "core-modules";
import { ValidateNewMessageTemplateOaObject } from "core-server";
import { observer } from "mobx-react";
import { useCallback, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { hideLoading, showLoading } from "web-common";
import { ButtonBase, InputEditing, RadioGroup, Toast } from "web-components";
interface IProps {
}
const resolver = classValidatorResolver(ValidateNewMessageTemplateOaObject)

export const CreateNewTemplateMessageOA = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('chat', { keyPrefix: "template_message_OA" });
    const { onRefresh, isCreateOrUpdate, itemUpdate, setCreateOrUpdate } = useManagementMessageTemplateOAContext()
    const { data, onSubmit, onClear, onUpdate } = useCreateMessageTemplateOaContext();
    const { control, check, formState: { errors }, clearError, reset } = useForm<ValidateNewMessageTemplateOaObject>({
        defaultData: data,
        validateOnBlur: true,
        resolver
    })
    const onClose = () => {
        onClear();
        clearError()
        onRefresh()
    }

    console.log("re-render111111")
    console.log(data, 'dât')

    useEffect(() => {
        reset(data)
    }, [data])

    const onCheck = useCallback(async () => {
        return check();
    }, [check]);

    const onSubmitData = async () => {
        if (!await onCheck()) {
            return;
        }
        showLoading()
        let res = await onSubmit();
        if (res.status) {
            Toast(t("success_create_template"), 'success')
            onClose()
            onRefresh()
        } else {
            Toast(res.message, 'error')
        }
        hideLoading();
    };

    const onUpdateData = async () => {
        if (!await onCheck()) {
            return;
        }
        showLoading()
        let res = await onUpdate();
        if (res.status) {
            Toast(t("success_update_template"), 'success')
            onClose()
            onRefresh()
        } else {
            Toast(res.message, 'error')
        }
        hideLoading();
    };

    const dataSampleType = [
        { value: SETTING_TEMPLATE_TYPE.TABLE_TYPE, label: t("table_type") },
        { value: SETTING_TEMPLATE_TYPE.TEXT_TYPE, label: t("text_type") },
        { value: SETTING_TEMPLATE_TYPE.OTP_TYPE, label: t("otp_type") }
    ]
    const dataPurposeType = [
        { value: SETTING_MESSAGE_TEMPLATE_PURPOSE.CONFIRM, label: t("confirm_and_update") },
        { value: SETTING_MESSAGE_TEMPLATE_PURPOSE.SUPPORT, label: t("support_after_transition") },
        { value: SETTING_MESSAGE_TEMPLATE_PURPOSE.UPDATE_ACCOUNT, label: t("update_account_info") },
        { value: SETTING_MESSAGE_TEMPLATE_PURPOSE.CHANGE_SERVICE, label: t("change_service_info") },
        { value: SETTING_MESSAGE_TEMPLATE_PURPOSE.ANNOUCE_PROMOTION, label: t("anounce_promotion") }
    ]

    return (
        <div className="w-full">
            <div className="flex justify-between items-center border-b py-3 px-3">
                <span className="font-medium text-llg">{t("template_message_OA")}</span>
            </div>
            <div className="flex flex-row w-full">
                <div className="flex flex-[2] py-3 pl-3 pr-[40px] flex-col">
                    <div className='w-full flex flex-col p-3 space-y-3 '>
                        <span className="text-llg font-medium">{t("message_content")}</span>
                        <div className="flex flex-col space-y-2">
                            <div className="flex flex-row w-full space-x-1">
                                <span className="text-md font-medium w-[100px] text-right">{t("template_name")}:</span>
                                <div className="flex-1 flex flex-col">
                                    <Controller
                                        control={control}
                                        name="messageContentName"
                                        render={({ field: { onChange, value } }) => {
                                            return <InputEditing
                                                placeholder={t("enter_tempalte_name")!}
                                                value={value}
                                                onChange={(text) => onChange(text)}
                                            />
                                        }}
                                    />
                                    {errors.messageContentName?.message && <span className=' font-normal text-lsm text-red-300'>{t(errors.messageContentName?.message)}</span>}
                                </div>
                            </div>
                            <div className="flex flex-row w-full space-x-1">
                                <span className="text-md font-medium w-[100px] text-right">{t("title")}:</span>
                                <div className="flex-1 flex flex-col">
                                    <Controller
                                        control={control}
                                        name="messageContentTile"
                                        render={({ field: { onChange, value } }) => {
                                            return <InputEditing
                                                placeholder={t("enter_title")!}
                                                value={value}
                                                onChange={(text) => onChange(text)}
                                            />
                                        }}
                                    />
                                    {errors.messageContentTile?.message && <span className=' font-normal text-lsm text-red-300'>{t(errors.messageContentTile?.message)}</span>}
                                </div>
                            </div>
                            <div className="flex flex-col w-full">
                                <span className="text-md font-medium w-[100px] text-right">{t("content")}:</span>
                                <div className="w-full pl-9 flex flex-col">
                                    <Controller
                                        control={control}
                                        name="messageContent"
                                        render={({ field: { onChange, value } }) => {
                                            return <textarea
                                                value={value}
                                                onChange={(e) => {
                                                    onChange(e.target.value)
                                                }}
                                                className='border outline-none border-gray-100 w-full h-[120px] px-3 py-1 resize-none'
                                                placeholder={t("enter_content") || ""}
                                            />
                                        }}
                                    />
                                    {errors.messageContent?.message && <span className=' font-normal text-lsm text-red-300'>{t(errors.messageContent?.message)}</span>}
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className='w-full flex flex-col p-3 space-y-3 '>
                        <span className="text-llg font-medium">{t("select_oa_and_app")}</span>
                        <div className="flex flex-col space-y-2">
                            <div className="flex flex-row w-full space-x-1">
                                <span className="text-md font-medium w-[100px] text-right">{t("app")}:</span>
                                <div className="flex-1">
                                    <span className="text-md">Ores</span>
                                </div>
                            </div>
                            <div className="flex flex-row w-full space-x-1">
                                <span className="text-md font-medium w-[100px] text-right">OA:</span>
                                <div className="flex-1 flex flex-col">
                                    <Controller
                                        control={control}
                                        name="oa_app_id"
                                        render={({ field: { onChange, value } }) => {
                                            return <InputEditing
                                                placeholder={t("enter_id_oa")!}
                                                value={value}
                                                onChange={(text) => onChange(text)}
                                            />
                                        }}
                                    />
                                    {errors.oa_app_id?.message && <span className=' font-normal text-lsm text-red-300'>{t(errors.oa_app_id?.message)}</span>}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="flex flex-[1.5] bg-gray-50">
                    <div className='w-full flex flex-col p-3 space-y-4 '>
                        <span className="text-llg font-medium">{t("setting")}</span>
                        <div className="w-full flex flex-col space-y-3">
                            <div className="w-full flex items-start flex-row space-x-2">
                                <span className="text-md">{t("sample_type")}</span>
                                <RadioGroup
                                    onChange={(value) => data.templateType = value}
                                    value={data.templateType}
                                    vertical
                                    data={dataSampleType}
                                    size="xs"
                                    primary
                                />
                            </div>
                            <div className="w-full flex items-start flex-row space-x-2">
                                <span className="text-md">{t("purpose")}</span>
                                <RadioGroup
                                    onChange={(value) => data.templatePurpose = value}
                                    value={data.templatePurpose}
                                    vertical
                                    data={dataPurposeType}
                                    size="xs"
                                    primary
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="flex justify-end space-x-2 py-2.5 px-3 border ">
                <ButtonBase label={t("button_cancel")!} template="ActionBase" onClick={() => { onClose() }} size="xs" />
                {isCreateOrUpdate && itemUpdate?.id ?
                    <ButtonBase label={t("update") || ""} iconLeft="save-outline" onClick={() => { onUpdateData() }} template="ActionBlue" size="xs" />
                    :
                    <ButtonBase label={t("add_new") || ""} iconLeft="save-outline" onClick={() => { onSubmitData() }} template="ActionBlue" size="xs" />
                }            </div>
        </div>
    )

})