import { ManageMessagTemplateContextType, useCreateMessagTemplateContext } from "core-modules";
import { observer } from "mobx-react";
import { useContext, useState } from "react";
import { useTranslation } from "react-i18next";
import { hideLoading, showLoading } from "web-common";
import { ButtonBase, InputEditing, Toast } from "web-components";

interface IProps {
    context: any
}
// const resolver = classValidatorResolver(CreateUnitObject)

export const CreateNewMessagTemplate = observer(({ context }: IProps) => {
    const [t, i18n, ready] = useTranslation('general-setting', { keyPrefix: 'manage_message_template' });
    const { setCreate, onRefresh, itemUpdate, setItemUpdate } = useContext(context) as ManageMessagTemplateContextType;
    const { data, onSubmit, onUpdate, onClear, initDataUpdate } = useCreateMessagTemplateContext()
    const [InputText, setInputText] = useState("")

    const checkValidate = async () => {
        data.error_name = undefined
        data.error_tag = undefined
        data.error_content = undefined

        let isCheck = true
        if (data.name === "") {
            data.error_name = "err_name"
            isCheck = false
        }
        if (data.tag === "") {
            data.error_tag = "err_tag"
            isCheck = false
        }
        if (data.content === "") {
            data.error_content = "err_content"
            isCheck = false
        }

        return isCheck
    }

    const onSubmitUnit = async () => {
        try {
            let check = await checkValidate()
            if (!check) return;
            let res;
            showLoading()
            if (itemUpdate) {
                res = await onUpdate();
            } else {
                res = await onSubmit();
            }
            if (res.status) {
                Toast(res.message, 'success');
                setCreate(false)
                setItemUpdate(undefined)
                onRefresh();
            } else {
                Toast(res.message, 'error');
            }
            hideLoading()
        }
        catch (error) {
            console.log(error)
            hideLoading()
        }
    }

    return (
        <div className="w-full space-y-2 py-2">
            <div className='w-full px-3 py-[14px] border-b border-gray-100'>
                <span className='font-medium text-llg'>{t('header')}</span>
            </div>

            <div className="w-[50%] flex flex-col space-y-3">
                {/* content */}
                <div className="w-full flex flex-row items-start ">
                    <span className="w-[133px] font-medium text-right text-md text-black mr-2">{t("message_template_name")}:</span>
                    <div className="w-[calc(100%-133px)]">
                        <InputEditing
                            value={data.name}
                            className="text-md"
                            placeholder={t("enter_messagtemplate_name") || ""}
                            onChange={(e) => {
                                data.name = e || ""
                            }}
                        />
                        {data.error_name && <span className=' font-normal text-lsm text-red-300'>{t(data.error_name)}</span>}
                    </div>
                </div>
            </div>
            <div className="w-[50%] flex flex-col space-y-3">
                {/* content */}
                <div className="w-full flex flex-row items-start ">
                    <span className="w-[133px] font-medium text-right text-md text-black mr-2">{t("message_template_tag")}:</span>
                    <div className="w-[calc(100%-133px)]">
                        <InputEditing
                            value={data.tag}
                            className="text-md"
                            placeholder={t("enter_messagtemplate_tag") || ""}
                            onChange={(e) => {
                                data.tag = e || ""
                            }}
                        />
                        {data.error_tag && <span className=' font-normal text-lsm text-red-300'>{t(data.error_tag)}</span>}
                    </div>
                </div>
            </div>
            <div className="w-full flex flex-row ">
                <span className="w-[133px] font-medium text-right text-md text-black mr-2">{t("note")}:</span>
                <div className="w-[calc(80%-133px)]">
                    <textarea
                        value={data?.content || ""}
                        onChange={(e) => {
                            data.content = e.target.value;
                        }}
                        className='border border-gray-200 w-full h-40 p-3 rounded resize-none outline-none focus:border-blue-300'
                        placeholder={t("enter_messagtemplate_content") || ""}
                    />
                </div>
            </div>

            <div className='w-full flex flex-row items-center justify-end px-3 py-[10px] space-x-2 border-t border-b border-gray-100'>
                <ButtonBase label={t('cancel')!}
                    size='xs'
                    type='button'
                    onClick={() => {
                        setCreate(false)
                        setItemUpdate(undefined)
                        onClear()
                    }
                    }
                />
                <ButtonBase
                    label={data.id ? t("update") || "" : t('add_new') || ""}
                    iconLeft='add-outline'
                    size='xs'
                    onClick={onSubmitUnit}
                    type='button'
                    template='ActionBlueOutline'
                />
            </div>
        </div>
    )
})