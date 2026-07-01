import { Spin } from "antd";
import { USING_TYPE } from "core-model";
import { TemplateEmailContextType, useCreateTemplateEmailContext } from "core-modules";
import { observer } from "mobx-react";
import { useContext, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { ButtonBase, RadioGroup, Toast } from "web-components";
import { HtmlEditorToolTemplateEmail } from "./html-editor-tool";

interface IProps {
    context: any
}

export const CreateTemplateEmailContainer = observer(({ context }: IProps) => {
    const { t } = useTranslation('template-email');
    const { data, onSubmit, onClear } = useCreateTemplateEmailContext();
    const [loading, setLoading] = useState(true);
    const { filter, setCreate, isCreate, onRefresh, itemUpdate, setItemUpdate } = useContext(context) as TemplateEmailContextType;

    useEffect(() => {
        if (isCreate) {
            setTimeout(() => {
                setLoading(false)
            }, 1000)
        } else {
            setLoading(true)
        }
    }, [isCreate]);


    const onClose = () => {
        setCreate(false);
        onRefresh();
        onClear();
        setItemUpdate(undefined);

    }
    const isValidate = () => {
        let isCheck = true;
        if (!data.name) {
            data.err_name = true
            isCheck = false
        } else {
            data.err_name = false
        }
        if (!data.code) {
            data.err_code = true
            isCheck = false
        } else {
            data.err_code = false
        }
        if (!data.title) {
            data.err_title = true
            isCheck = false
        } else {
            data.err_title = false
        }
        return isCheck
    }


    const onSubmitData = async () => {
        if (!isValidate()) return;
        let res = await onSubmit();
        if (res.status) {
            onClose();
            Toast(t(res.message), "success");
        } else {
            Toast(res.message, "error");
        }
    }


    return (
        <div className="  flex flex-col w-full h-full">
            <div className="text-llg font-medium py-4 px-3 border-b">
                {itemUpdate ? t("update_email") : t("add_new_email")}
            </div>
            <div className=" px-3 space-y-2.5 py-3">
                <div className=" flex flex-row items-center space-x-2">
                    <span className="text-lmd  w-[200px] text-end">{t("name_email")}:</span>
                    <div className=" flex flex-col w-full">
                        <input
                            placeholder={t("enter_name_email")!}
                            value={data.name}
                            onChange={(e) => data.name = (e.target.value)}
                            type="text" className="w-1/2 focus:outline-none bg-transparent focus:ring-2 
                    focus:ring-transparent  hover:none border-b px-2 py-1" />
                        {data.err_name && <span className=' font-normal text-lsm text-red-300'>{t("error_name_empty")}</span>}
                    </div>

                </div>

                <div className=" flex flex-row items-center space-x-2">
                    <span className="text-lmd  w-[200px] text-end">{t("code")}:</span>
                    <div className=" flex flex-col w-full">
                        <input
                            placeholder={t("enter_code")!}
                            value={data.code}
                            onChange={(e) => data.code = (e.target.value)}
                            type="text" className="w-1/3 focus:outline-none bg-transparent focus:ring-2 
                    focus:ring-transparent  hover:none border-b px-2 py-1" />
                        {data.err_code && <span className=' font-normal text-lsm text-red-300'>{t("error_code_empty")}</span>}
                    </div>
                </div>
                <div className=" flex flex-row items-center space-x-2">
                    <span className="text-lmd  w-[176px] text-end">{t("useing")}:</span>
                    <RadioGroup
                        primary
                        value={data.using}
                        onChange={(value) => data.using = value}
                        data={[
                            { label: t("contact"), value: USING_TYPE.CONTACT },
                            { label: t("customer"), value: USING_TYPE.CUSTOMER },
                            { label: t("agency"), value: USING_TYPE.AGENCY },
                        ]} />
                </div>
                <div className=" flex flex-row items-center space-x-2">
                    <span className="text-lmd  w-[200px] text-end">{t("title")}:</span>
                    <div className=" flex flex-col w-full">
                        <input
                            placeholder={t("enter_title")!}
                            value={data.title}
                            onChange={(e) => data.title = (e.target.value)}
                            type="text" className="w-1/3 focus:outline-none bg-transparent focus:ring-2 
                    focus:ring-transparent  hover:none border-b px-2 py-1" />
                        {data.err_title && <span className=' font-normal text-lsm text-red-300'>{t("error_title_empty")}</span>}
                    </div>
                </div>
                <div className="flex flex-col space-x-2 space-y-2">
                    <span className="text-lmd  w-[178px] text-end">{t("content")}:</span>
                </div>

            </div>
            <div className="  px-3 flex flex-col w-full h-full overflow-y-auto overflow-x-hidden">
                {
                    !loading && <HtmlEditorToolTemplateEmail />
                }
                {
                    loading &&
                    <div className="w-full h-full flex flex-row items-center justify-center">
                        <Spin />
                    </div>
                }
                <div className="px-3 flex-none">
                    {data.errTemplateText && <span className=' font-normal text-lsm text-red-300'>{t(data.errTemplateText)}</span>}
                </div>
            </div>
            <div className=" flex flex-row w-full justify-end px-3 py-2.5 border-y space-x-3">
                <ButtonBase
                    onClick={() => { onClose() }}
                    label={t("cancle")!} template="ActionBlueOutline" size="xs" />
                <ButtonBase
                    iconLeft="add-outline"
                    label={t("confirm")!}
                    template="ActionBlue"
                    size="xs"
                    onClick={() => { onSubmitData() }} />
            </div>
        </div>
    )
});

