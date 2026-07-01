import { useCreateContractTemplateContext } from "core-modules";
import { debounce } from "debounce";
import { HtmlEditor } from "devextreme-react";
import { observer } from "mobx-react";
import { useRef } from "react";
import { useTranslation } from "react-i18next";
import { useReactToPrint } from "react-to-print";
import { dataVariable } from "web-common";
import { ButtonBase, InputCKediter } from "web-components";
// import "./style/html-editor.css";

const mentionsConfig = [
    {
        dataSource: dataVariable.map(el => {
            return {
                text: el.key_name
            }
        }),
        searchExpr: 'text',
        displayExpr: 'text',
        valueExpr: 'text',
    }
]

const variable = dataVariable

interface IProps {
}

export const HtmlEditorTool = observer(({ }: IProps) => {
    const [t, i18n, ready] = useTranslation('contract-template');
    const { data } = useCreateContractTemplateContext()
    const printingRef = useRef<any>()

    const replaceMentionsSampleValue = (htmlContent, keyWords) => {
        let replacedContent = htmlContent
        keyWords.forEach(item => {
            let keyString = `<span class="dx-mention" spellcheck="false" data-marker="@" data-mention-value="${item.key_name}" data-id="${item.key_name}">﻿<span contenteditable="false"><span>@</span>${item.key_name}</span>﻿</span>`;
            keyString = keyString.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            const regex = new RegExp(keyString, 'g');
            replacedContent = replacedContent.replace(regex, item.sample_value);
        });
        return replacedContent;
    };

    const debouncedChangeHandler = debounce((value) => {
        data.template_text = value;
    }, 500)

    const handlePrint = useReactToPrint({
        pageStyle: `@media print {
            @page { size: A4; }
            .dx-quill-container ql-container ql-disabled{
                border: none;
            }
         }`,
        content: () => printingRef.current,
    })

    return (
        <div className="h-full w-full flex flex-row">
            <div className="w-1/2 h-full">
                <InputCKediter
                    className="w-full h-full"
                    showKeyWord={true}
                    keyVariable={variable}
                    value={data.template_text}
                    onChange={debouncedChangeHandler}
                    mentionsConfig={mentionsConfig}
                />
            </div>
            <div className="w-1/2 h-full flex flex-col">
                <div className="h-[50px] flex-none flex flex-row justify-between items-center px-3 bg-gray-50 border-y">
                    <span className="text-lg text-gray-500">{t("preview_temp")}</span>
                    <ButtonBase
                        onClick={() => handlePrint()}
                        label={t("test_print")!} template='ActionBlue' size='small'
                        iconLeft="printer-outline"
                    />
                </div>
                <div className="w-full h-full flex flex-col overflow-auto overflow-y-hidden overflow-x-hidden">
                    <HtmlEditor
                        className="w-full h-full cursor-not-allowed "
                        ref={printingRef}
                        readOnly
                        value={replaceMentionsSampleValue(data.template_text, dataVariable)}
                    />
                </div>
            </div>
        </div>
    )
})