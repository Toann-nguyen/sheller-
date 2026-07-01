import { useCreateTemplateEmailContext } from "core-modules";
import { debounce } from "debounce";
import { HtmlEditor } from "devextreme-react";
import { observer } from "mobx-react";
import { useMemo, useRef } from "react";
import { useTranslation } from "react-i18next";
import { InputCKediter } from "web-components";
// import "./style/html-editor.css";



interface IProps {
}

export const HtmlEditorToolTemplateEmail = observer(({ }: IProps) => {
    const [t, i18n, ready] = useTranslation('contract-template');
    const { data, keyList } = useCreateTemplateEmailContext()
    const printingRef = useRef<any>();
    const replaceMentionsSampleValue = (htmlContent, keyWords) => {
        let replacedContent = htmlContent
        keyWords.forEach(item => {
            // let keyname = item.key_name.replace('@', '')
            // let keyString = `<span class="dx-mention" spellcheck="false" data-marker="@" data-mention-value="${keyname}" data-id="${keyname}">﻿<span contenteditable="false"><span>@</span>${keyname}</span>﻿</span>`;
            let keyString = item.key_name
            keyString = keyString.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            const regex = new RegExp(keyString, 'g');
            replacedContent = replacedContent && replacedContent.replace(regex, item.sample_value);
        });
        return replacedContent;
    };
    const replaceMentionsSampleValueV2 = (htmlContent, keyWords) => {
        let replacedContent = htmlContent
        keyWords.forEach(item => {
            let keyname = item.key_name.replace('@', '')
            let keyString = `<span class="dx-mention" spellcheck="false" data-marker="@" data-mention-value="${keyname}" data-id="${keyname}">﻿<span contenteditable="false"><span>@</span>${keyname}</span>﻿</span>`;
            keyString = keyString.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            const regex = new RegExp(keyString, 'g');
            replacedContent = replacedContent && replacedContent.replace(regex, item.key_name);
        });
        return replacedContent;
    };

    const debouncedChangeHandler = debounce((value) => {
        data.template_text = replaceMentionsSampleValueV2(value, keyList);
    }, 500)

    const mentionsConfig = useMemo(() => {
        
    const mentionsConfig = [
        {
            dataSource: keyList.map(el => {
                return {
                    text: el.key_name.replace('@', '')
                }
            }),
            searchExpr: 'text',
            displayExpr: 'text',
            valueExpr: 'text',
        }
    ]
    return mentionsConfig
    },[keyList])

    

    return (
        <div className="h-[500px] w-full flex flex-row">
            <div className="w-1/2 h-full ">
                <InputCKediter
                    className="w-full h-full"
                    showKeyWord={true}
                    keyVariable={keyList}
                    value={data.template_text}
                    onChange={debouncedChangeHandler}
                    mentionsConfig={mentionsConfig}
                />
            </div>
            <div className="w-1/2 h-full flex flex-col">
                <div className="h-[50px] flex-none flex flex-row justify-between items-center px-3 bg-gray-50 border-y">
                    <span className="text-lg text-gray-500">{t("preview_temp")}</span>
                </div>
                <div className="w-full h-full flex flex-col overflow-auto overflow-y-hidden overflow-x-hidden">
                    <HtmlEditor
                        className="w-full h-full cursor-not-allowed "
                        ref={printingRef}
                        readOnly
                        value={replaceMentionsSampleValue(data.template_text, keyList)}
                    />
                </div>
            </div>
        </div>
    )
})