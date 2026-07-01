import { NotificationTemplateContextType, useCreateNotificationTemplateContext } from "core-modules";
import { cacheService } from "core-service";
import { observer } from "mobx-react";
import { useContext, useMemo } from "react";
import { useTranslation } from "react-i18next";
import { ButtonBase, InputCKediter, InputEditing, RadioGroup, Toast } from "web-components";

interface IProps {
    context: any
}
export const CreateNotificationTemplateContainer = observer(({ context }: IProps) => {
    const [t, i18n, ready] = useTranslation('general-setting', { keyPrefix: "notification_template" });
    const { setCreate, onRefresh, itemUpdate, setItemUpdate } = useContext(context) as NotificationTemplateContextType;
    const { data, onSubmit, onUpdate, onClear, initDataUpdate } = useCreateNotificationTemplateContext()

    const checkInputName = () => {
        if (data.name === "") {
            data.error_name = "error_name"
            return false
        }
        if (data.template_text === "") {
            data.error_tempalte_text = "error_tempalte_text"
            return false
        }
        data.error_name = ""
        data.error_tempalte_text = ""
        return true
    }

    const handleChangeActive = (value) => {
        data.status = value
    }

    const handleChangeInput = (value) => {
        data.name = value
    }

    const onSubmitUnit = async () => {
        try {
            let check = await checkInputName()
            if (check) {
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
                    cacheService.getUnit();
                } else {
                    Toast(res.message, 'error');
                }
            }
        }
        catch (error) {
            console.log(error)
        }
    }

    const handleTextChange = (value) => {
        data.template_text = value
    }

    useMemo(async () => {
        if (!itemUpdate) return;
        await initDataUpdate(itemUpdate);
    }, [itemUpdate])


    const radioGroupData = [
        { value: 1, label: t("publish") },
        { value: 0, label: t("unpublish") }
    ]
    return (
        <div className="w-full">
            <div className='w-full px-3 py-[14px] border-b border-gray-100'>
                <span className='font-medium text-llg'>{t('notification_template')}</span>
            </div>
            <div className="w-full py-4 flex flex-col space-y-2">
                {/* content */}
                <div className="w-1/2 flex flex-row items-start ">
                    <span className="w-[133px] font-medium text-right text-llg text-black mr-2">{t("title")}:</span>
                    <div className="w-[calc(100%-133px)]">
                        <InputEditing
                            value={data.name}
                            className="font-medium text-llg"
                            placeholder={t("enter_title") || ""}
                            onChange={handleChangeInput}
                        />
                        {data.error_name !== "" && <span className=' font-normal text-lsm text-red-300'>{t("error_name")}</span>}
                    </div>
                </div>

                <div className="w-full flex flex-row items-center">
                    <span className="w-[133px] font-normal text-right text-md text-black mr-2">{t("status")}:</span>
                    <RadioGroup
                        primary
                        size='xs'
                        value={data.status}
                        data={radioGroupData}
                        onChange={handleChangeActive}
                    />
                </div>

                <div className="w-full flex flex-col space-y-2">
                    <span className="w-[133px] font-normal text-right text-md text-black mb-1">{t("content")}:</span>
                    <div className="w-full h-[300px] px-5 flex flex-col space-y-1">
                        <InputCKediter
                            placeholder={t("enter_content") || ""}
                            value={data.template_text}
                            onChange={handleTextChange}
                        />
                        {data.error_tempalte_text !== "" && <span className=' font-normal text-lsm text-red-300'>{t("error_tempalte_text")}</span>}
                    </div>
                </div>
            </div>

            <div className='w-full flex flex-row items-center justify-end px-3 py-[10px] space-x-2 border-t border-b border-gray-100'>
                <ButtonBase label={t('cancel')!}
                    size='xs'
                    type='button'
                    onClick={() => {
                        onClear()
                        setCreate(false)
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