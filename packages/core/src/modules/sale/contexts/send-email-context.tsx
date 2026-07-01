import { makeObservable, observable } from "mobx";
import React, { useContext, useEffect } from "react";
import { AddvanceSettingAPI } from "../../../based/servers";
import { DataVarieableMappingType, ResponseUseCase, TemplateEmailModel, USING_TYPE } from "../../../models";
import { ContactsContext, ContactsContextType } from "./ContactsProvider";
export class SendTemplateEmailModel {
    @observable id?: number = undefined;
    @observable name?: string = undefined;
    @observable template_subject?: string = undefined;
    @observable template_text?: string = undefined;
    @observable used_for_entity?: USING_TYPE = USING_TYPE.CONTACT;
    @observable template_code?: string = undefined;
    @observable errTemplateText?: boolean = false;
    @observable err_name?: boolean = false;
    @observable err_code?: boolean = false;
    @observable err_title?: boolean = false;
    @observable selected_preview?: TemplateEmailModel = new TemplateEmailModel();

    constructor() {
        makeObservable(this);
    }
}
export type SendEmailContextType = {
    dataEmail?: SendTemplateEmailModel;
    listEmail: TemplateEmailModel[];
    setItemUpdate: (item: TemplateEmailModel) => void;
    itemUpdate?: TemplateEmailModel;
    onClear: () => void;
    onSubmit: () => Promise<ResponseUseCase<any>>;
    isValidate: () => boolean;
    onSendEmailContact: () => Promise<any>;
    keyList: DataVarieableMappingType[]
}
export const SendEmailContext = React.createContext<SendEmailContextType>({
    dataEmail: undefined,
    listEmail: [],
    setItemUpdate: () => { },
    itemUpdate: undefined,
    onClear: () => { },
    onSubmit: () => new Promise<any>(() => { }),
    isValidate: () => false,
    onSendEmailContact: () => new Promise<any>(() => { }),
    keyList: []
})

export function useSendEmailContext(): SendEmailContextType {
    return React.useContext(SendEmailContext)
}
interface IProps {
    children: React.ReactNode;
}
export const SendEmailProvider = ({ children }: IProps) => {
    const value = useProviderSendEmailContext()
    return <SendEmailContext.Provider value={value}>{children}</SendEmailContext.Provider>
}

function useProviderSendEmailContext(): SendEmailContextType {
    const [dataEmail, setDataEmail] = React.useState<SendTemplateEmailModel>(new SendTemplateEmailModel());
    const [listEmail, setListEmail] = React.useState<TemplateEmailModel[]>([]);
    const [itemUpdate, setItemUpdate] = React.useState<TemplateEmailModel | undefined>(undefined);
    const { dataSelect } = useContext(ContactsContext) as ContactsContextType;
    const [keyList, setKeyList] = React.useState([])

    useEffect(() => {
        getDataListEmail();
        getEmailVariable()
    }, [])

    useEffect(() => {
        if (itemUpdate) {
            dataEmail.template_code = itemUpdate.template_code;
            dataEmail.name = itemUpdate.name;
            dataEmail.template_subject = itemUpdate.template_subject;
            dataEmail.template_text = itemUpdate.template_text;
            dataEmail.used_for_entity = +itemUpdate.used_for_entity;
        }
    }, [itemUpdate]);


    const replaceMentionsSampleValue = (htmlContent, keyWords) => {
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


    const onSendEmailContact = async () => {
        if (!dataEmail.selected_preview?.name) return;
        if (!dataEmail.selected_preview?.template_text) return;
        if (dataSelect.length === 0) return;
        // if (dataSelect.find(item => !item.email)) {
        //     return;
        // }

        let param = {
            receivers: dataSelect.filter(item => item.email !== undefined && item.email !== "" && item.email !== null).map(x => {
                return {
                    email: x.email,
                    id: x.id
                }
            }),
            email_content: replaceMentionsSampleValue(dataEmail.selected_preview?.template_text, keyList),
            subject: dataEmail.selected_preview?.name,
            receiver_type: "lead"
        }
        let res = await AddvanceSettingAPI.sendEmailContact(param);
        if (res.Status) {
            return res.Data;
        }
        return res
    }

    const getEmailVariable = async () => {
        let resApi = await AddvanceSettingAPI.emailVariable({ type: 1})
        if (resApi.Status) {
        let newdata = resApi.Data.data.map(el => {
            return {
                key_name: el.code,
                description: el.description,
                sample_value: el.value_preview
            }
        })
        setKeyList(newdata)
        }
    }

    const getDataListEmail = async () => {
        let res = await AddvanceSettingAPI.getTemplateEmail();
        if (res.Status) setListEmail(res.Data.data);
    }
    const onClear = () => {
        dataEmail.template_code = ""
        dataEmail.template_text = ""
        dataEmail.name = ""
        dataEmail.template_subject = ""
        dataEmail.errTemplateText = false;
        dataEmail.err_code = false;
        dataEmail.err_title = false;
        dataEmail.err_name = false;
        dataEmail.used_for_entity = USING_TYPE.CONTACT
    }
    const isValidate = () => {
        let isCheck = true;
        if (!dataEmail.name) {
            dataEmail.err_name = true
            isCheck = false
        } else {
            dataEmail.err_name = false
        }
        if (!dataEmail.template_code) {
            dataEmail.err_code = true
            isCheck = false
        } else {
            dataEmail.err_code = false
        }
        if (!dataEmail.template_subject) {
            dataEmail.err_title = true
            isCheck = false
        } else {
            dataEmail.err_title = false
        }
        if (!dataEmail.template_text) {
            dataEmail.errTemplateText = true
            isCheck = false
        } else {
            dataEmail.errTemplateText = false
        }
        return isCheck
    }

    const onSubmit = async (): Promise<ResponseUseCase<any>> => {

        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: undefined
        }

        let params = {
            name: dataEmail.name,
            template_code: dataEmail.template_code,
            used_for_entity: dataEmail.used_for_entity,
            template_subject: dataEmail.template_subject,
            template_text: dataEmail.template_text,
        }
        if (!itemUpdate) {
            let resApi = await AddvanceSettingAPI.createTemplateEmail(params)
            if (resApi.Status) {
                res.status = true
                res.message = 'success_create'
                onClear();
                getDataListEmail();
            } else {
                res.status = false
                res.message = resApi.Message
            }
        } else {
            let resApi = await AddvanceSettingAPI.updateTemplateEmail(itemUpdate.id, params)
            if (resApi.Status) {
                res.status = true
                res.message = 'success_update'
                onClear();
                getDataListEmail();
            } else {
                res.status = false
                res.message = resApi.Message
            }

        }

        return res
    }

    return {
        dataEmail,
        listEmail,
        keyList,
        setItemUpdate,
        itemUpdate,
        onClear,
        onSubmit,
        isValidate,
        onSendEmailContact

    }

}