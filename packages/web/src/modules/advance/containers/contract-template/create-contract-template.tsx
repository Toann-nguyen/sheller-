import { Spin, Switch } from "antd";
import { CONTRACT_TEMPLATE_TYPE } from "core-model";
import { useCreateContractTemplateContext, useManagementContractTemplateContext } from "core-modules";
import { observer } from "mobx-react";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { hideLoading, showLoading } from "web-common";
import { ButtonBase, InputEditing, RadioGroup, Toast } from "web-components";
import { HtmlEditorTool } from "./html-editor-tool";

export const ContactCreateTemplate = observer(() => {
    const [t, i18n, ready] = useTranslation('contract-template');
    const { setCreateOrUpdate, onRefresh, isCreateOrUpdate } = useManagementContractTemplateContext();
    const { data, onClear, onSubmit } = useCreateContractTemplateContext()
    const editorRef = useRef<any>()
    const [loading, setLoading] = useState(true)

    const dataContractType = [
        {
            value: CONTRACT_TEMPLATE_TYPE.BUY,
            label: t("buy")
        },
        {
            value: CONTRACT_TEMPLATE_TYPE.SELL,
            label: t("sell")
        },
        {
            value: CONTRACT_TEMPLATE_TYPE.RULE,
            label: t('rule'),
        },
        {
            value: CONTRACT_TEMPLATE_TYPE.ADDENDUM,
            label: t('addendum_contract'),
        },
        {
            value: CONTRACT_TEMPLATE_TYPE.OTHER,
            label: t("other")
        },
    ]

    useEffect(() => {
        if (isCreateOrUpdate) {
            setTimeout(() => {
                setLoading(false)
            }, 1000)
        } else {
            setLoading(true)
        }
    }, [isCreateOrUpdate])

    const onClose = () => {
        onClear();
        onRefresh()
        setCreateOrUpdate(undefined);
    }

    const validateField = () => {
        data.errName = undefined
        data.errTemplateText = undefined

        let isCheck = true
        if (data.name == '') {
            data.errName = 'error_name_empty'
            isCheck = false
        }
        if (data.template_text == '') {
            data.errTemplateText = 'error_templateEmty'
            isCheck = false
        }

        return isCheck
    }

    const onSubmitData = async () => {
        try {
            if (validateField()) {
                let res = await onSubmit();
                showLoading()
                if (res.status) {
                    Toast(res.message || "", "success")
                    onClose()
                } else {
                    Toast(res.message || "", "error")
                }
                hideLoading()
            }
        } catch (error) {
            console.log(error)
        }
    };
    const onSaveDraft = async () => {
        try {
            if (validateField()) {
                let res = await onSubmit();
                showLoading()
                if (res.status) {
                    Toast(res.message || "", "success")
                    onClose()
                } else {
                    Toast(res.message || "", "error")
                }
                hideLoading()
            }
        } catch (error) {
            console.log(error)
        }
    };

    return <div className="flex flex-col w-full h-full pt-3">
        <div className="flex flex-row flex-none mb-3">
            <div className="flex flex-[2] flex-row space-x-2">
                <span className="w-[108px]  flex-none text-right">{t("name")}:</span>
                <div className="flex flex-col w-full space-y-1">
                    <InputEditing
                        value={data.name}
                        onChange={(value) => data.name = value!}
                        placeholder={t("place_name")!} />
                    {data.errName && <span className=' font-normal text-lsm text-red-300'>{t(data.errName)}</span>}
                </div>
            </div>
            <div className="flex flex-1 flex-row space-x-2 items-center">
                <span className="w-[108px]  flex-none text-right">{t("status")}:</span>
                <Switch
                    style={{ backgroundColor: Boolean(data.is_active) == true ? "#174291" : "gray" }}
                    defaultChecked={Boolean(data.is_active)}
                    onChange={() => {
                        if (Boolean(data.is_active)) {
                            data.is_active = 0
                        } else {
                            data.is_active = 1
                        }
                    }}
                    size='small'
                />
                <span>{t("active")}</span>
            </div>
        </div>
        <div className="flex flex-row flex-none justify-between mb-3">
            <div className="flex flex-row space-x-2 items-center">
                <span className="w-[108px] flex-none text-right">{t("contract_type")}:</span>
                <RadioGroup
                    value={data.type}
                    onChange={(value) => data.type = value}
                    data={dataContractType} primary />
            </div>
        </div>
        <div className="flex flex-col w-full h-full overflow-y-auto overflow-x-hidden">
            {
                !loading && <HtmlEditorTool />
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


        <div className="flex flex-row flex-none justify-end space-x-2 py-2 px-3 border-y">
            <ButtonBase label={t("cancel")!}
                onClick={() => { onClose() }}
                template="ActionBase" size="xs" />
            <ButtonBase label={t("save_darft")!}
                onClick={() => {
                    onSaveDraft()
                }}
                template="ActionBlueOutline" size="xs" />
            <ButtonBase label={t("done")!} size="xs"
                onClick={() => { onSubmitData() }}
                template="ActionBlue" />
        </div>
    </div>
})