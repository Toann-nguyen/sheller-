
import { observer } from "mobx-react";
import React, { useContext, useEffect, useState } from "react";
import { AddvanceSettingAPI } from "../../../based/servers";
import { DataTemplateEmailModel, DataVarieableMappingType, ResponseUseCase, USING_TYPE } from "../../../models";
import { TemplateEmailContextType } from "../provider";



export const CreateTemplateEmailContext = React.createContext<CreateTemplateEmailContextType>({
    data: new DataTemplateEmailModel(),
    onSubmit: () => new Promise<any>(() => { }),
    onClear: () => { },
    keyList: []
})

export type CreateTemplateEmailContextType = {
    data: DataTemplateEmailModel
    onSubmit: () => Promise<any>
    onClear: () => void
    keyList: DataVarieableMappingType[]
}

export function useCreateTemplateEmailContext(): CreateTemplateEmailContextType {
    return useContext(CreateTemplateEmailContext)
}

interface IProps {
    children: React.ReactNode
    context: any
}

export const CreateTemplateEmailProvider = observer(({ children, context }: IProps) => {
    const zoomUsValue = useProviderCreateTemplateEmailContext(context)
    return <CreateTemplateEmailContext.Provider value={zoomUsValue}>{children}</CreateTemplateEmailContext.Provider>
})

function useProviderCreateTemplateEmailContext(context): CreateTemplateEmailContextType {
    const [data, setData] = useState<DataTemplateEmailModel>(new DataTemplateEmailModel());
    const { itemUpdate, setItemUpdate } = useContext(context) as TemplateEmailContextType;
    const [keyList, setKeyList] = useState([])

    useEffect(() => {
        initData()
        if (itemUpdate) {
            data.code = itemUpdate.template_code
            data.name = itemUpdate.name
            data.title = itemUpdate.template_subject
            data.template_text = itemUpdate.template_text
            data.using = +itemUpdate.used_for_entity
        }
    }, [itemUpdate])

    const initData = ( )=> {
        getEmailVariable()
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


    const onClear = () => {
        data.code = ""
        data.content = ""
        data.name = ""
        data.title = ""
        data.template_text = "";
        data.errTemplateText = "";
        data.errName = "";
        data.err_code = false;
        data.err_title = false;
        data.err_name = false;
        data.using = USING_TYPE.CONTACT
    }

    const onSubmit = async (): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: undefined
        }

        let params = {
            name: data.name,
            template_code: data.code,
            used_for_entity: data.using,
            template_subject: data.title,
            template_text: data.template_text,
        }
        if (!itemUpdate) {
            let resApi = await AddvanceSettingAPI.createTemplateEmail(params)
            if (resApi.Status) {
                res.status = true
                res.message = 'success_create'
                onClear()
            } else {
                res.status = false
                res.message = resApi.Message
            }
        } else {
            let resApi = await AddvanceSettingAPI.updateTemplateEmail(itemUpdate.id, params)
            if (resApi.Status) {
                res.status = true
                res.message = 'success_update'
                onClear()
            } else {
                res.status = false
                res.message = resApi.Message
            }

        }

        return res
    }


    return {
        data: data,
        keyList,
        onSubmit: onSubmit,
        onClear: onClear,
    }
}

