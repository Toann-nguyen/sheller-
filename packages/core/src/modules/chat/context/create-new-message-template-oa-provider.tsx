import { runInAction } from "mobx";
import { observer } from "mobx-react";
import React, { useContext, useEffect, useState } from "react";
import { ChatAPI, DataMessageTemplateOaModel } from '../../../based/servers';
import { ResponseUseCase, TemplateOaModel } from '../../../models';
import { useManagementMessageTemplateOAContext } from "./management-message-template-oa-state";



export const CreateMessageTemplateOaContext = React.createContext<CreateMessageTemplateOaContextType>({
    data: new DataMessageTemplateOaModel(),
    onSubmit: () => new Promise<any>(() => { }),
    onUpdate: () => new Promise<any>(() => { }),
    onClear: () => { },

})

export type CreateMessageTemplateOaContextType = {
    data: DataMessageTemplateOaModel
    onSubmit: () => Promise<any>
    onUpdate: () => Promise<any>
    onClear: () => void

}

export function useCreateMessageTemplateOaContext(): CreateMessageTemplateOaContextType {
    return useContext(CreateMessageTemplateOaContext)
}

interface IProps {
    children: React.ReactNode
}

export const CreateMessageTemplateOaProvider = observer(({ children }: IProps) => {
    const zoomUsValue = useProviderCreateStaffContext()
    return <CreateMessageTemplateOaContext.Provider value={zoomUsValue}>{children}</CreateMessageTemplateOaContext.Provider>
})

function useProviderCreateStaffContext(): CreateMessageTemplateOaContextType {
    const [data, setData] = useState<DataMessageTemplateOaModel>(new DataMessageTemplateOaModel())
    const { isCreateOrUpdate, itemUpdate, setItemUpdate, setCreateOrUpdate } = useManagementMessageTemplateOAContext()

    const getDetailTemplateOaData = async (id) => {
        let res = await ChatAPI.getDetailMessageTemplateOA(id);
        if (res.Status) {
            return res.Data;
        }
        return undefined;
    }

    const initData = async (item?: TemplateOaModel) => {
        let resDetail = await getDetailTemplateOaData(item?.id)
        console.log(resDetail, "resDetail")
        if (resDetail) {
            runInAction(() => {
                data.id = resDetail?.id
                data.oa_id = resDetail?.oa_id
                data.oa_app_id = resDetail?.oa_app_id;
                data.messageContentName = resDetail?.template_name;
                data.messageContentTile = resDetail?.template_title;
                data.messageContent = resDetail?.message_content;
                data.oa_app_id = resDetail?.oa_app_id;
                data.templatePurpose = resDetail?.template_purpose
                data.templateType = resDetail?.template_type
            })
        }
    }


    useEffect(() => {
        if (isCreateOrUpdate && itemUpdate) {
            initData(itemUpdate);
        }
    }, [itemUpdate])

    useEffect(() => {
        if (isCreateOrUpdate && !itemUpdate) {
            setData(new DataMessageTemplateOaModel())
        }
    }, [isCreateOrUpdate])



    const onClear = () => {
        setItemUpdate(undefined)
        setCreateOrUpdate(undefined)
        setData(new DataMessageTemplateOaModel())
    }

    const onUpdate = async (): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: undefined
        }
        let params = {
            "oa_id": "3231743435555",
            "oa_app_id": data.oa_app_id,
            "template_purpose": data.templatePurpose,
            "template_name": data.messageContentName,
            "template_title": data.messageContentTile,
            "message_content": data.messageContent,
            "template_type": data.templateType
        }

        let resApi = await ChatAPI.updateMessageTemplateOA(data.id, params)
        if (resApi.Status) {
            res.status = true
            onClear()
        } else {
            res.status = false
            res.message = resApi.Message
        }
        return res
    }
    const onSubmit = async (): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: undefined
        }
        let params = {
            "oa_id": "3231743435555",
            "oa_app_id": data.oa_app_id,
            "template_purpose": data.templatePurpose,
            "template_name": data.messageContentName,
            "template_title": data.messageContentTile,
            "message_content": data.messageContent,
            "template_type": data.templateType
        }

        let resApi = await ChatAPI.createNewMessageTemplateOA(params)
        if (resApi.Status) {
            res.status = true
            onClear()
        } else {
            res.status = false
            res.message = resApi.Message
        }
        return res
    }

    return {
        data: data,
        onSubmit: onSubmit,
        onUpdate: onUpdate,
        onClear: onClear,
    }
}

