import { makeObservable, observable } from 'mobx';
import { observer } from "mobx-react";
import React, { useContext, useMemo, useState } from "react";
import { AddvanceSettingAPI } from '../../../based/servers';
import { ManageMessagTemplateModel, ResponseUseCase } from '../../../models';
import { useManageMessagTemplateContext } from './manage-message-template-context-provider';

export class DataCreateMessagTemplateModel {
    @observable id?: string = undefined;
    @observable name?: string = undefined;
    @observable tag?: string = undefined;
    @observable content?: string = undefined;

    @observable error_name?: string = undefined;
    @observable error_tag?: string = undefined;
    @observable error_content?: string = undefined;
   
    constructor() {
        makeObservable(this)
    }
}

export const CreateMessagTemplateContext = React.createContext<CreateMessagTemplateContextType>({
    data: new DataCreateMessagTemplateModel(),
    onSubmit: () => new Promise<any>(() => { }),
    onUpdate: () => new Promise<any>(() => { }),
    onClear: () => { },
    initDataUpdate: (MessagTemplateUpdate: ManageMessagTemplateModel) => { " " },
    onDelete: (id) => new Promise<any>(() => { }),
})

export type CreateMessagTemplateContextType = {
    data: DataCreateMessagTemplateModel
    onSubmit: () => Promise<any>
    onUpdate: () => Promise<any>
    onClear: () => void
    initDataUpdate: (MessagTemplateUpdate: ManageMessagTemplateModel) => void
    onDelete: (id) => Promise<any>
}

export function useCreateMessagTemplateContext(): CreateMessagTemplateContextType {
    return useContext(CreateMessagTemplateContext)
}

interface IProps {
    children: React.ReactNode
}

export const CreateMessagTemplateProvider = observer(({ children }: IProps) => {
    const zoomUsValue = useProviderCreateMessagTemplateContext()
    return <CreateMessagTemplateContext.Provider value={zoomUsValue}>{children}</CreateMessagTemplateContext.Provider>
})

function useProviderCreateMessagTemplateContext(): CreateMessagTemplateContextType {
    const [data, setData] = useState<DataCreateMessagTemplateModel>(new DataCreateMessagTemplateModel())
    const { itemUpdate, isCreate } = useManageMessagTemplateContext()


    const initDataUpdate = async (MessagTemplateUpdate) => {
        // let resDetail = await getDetailUnit(MessagTemplateUpdate.id);
        data.id = MessagTemplateUpdate.id;
        data.name = MessagTemplateUpdate.name;
        data.tag = MessagTemplateUpdate.tag;
        data.content = MessagTemplateUpdate.content;
    }

    const onClear = () => {
        data.name = undefined
        data.tag = undefined
        data.content = undefined
        data.id = undefined
        data.error_name = undefined
        data.error_tag = undefined
        data.error_content = undefined
    }

    const onSubmit = async (): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: undefined
        }

        let params = {
            "name": data.name,
            "tag": data.tag,
            "content": data.content,
        }

        let resApi = await AddvanceSettingAPI.createMessageTemplate(params)
        if (resApi.Status) {
            res.status = true
            res.message = res.message
            onClear()
        } else {
            res.status = false
            res.message = resApi.Message
        }
        return res
    }

    const onUpdate = async () => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: undefined
        }

        let params = {
            "name": data.name,
            "tag": data.tag,
            "content": data.content,
        }
        let resApi = await AddvanceSettingAPI.updateMessageTemplate(data!.id, params)
        if (resApi.Status) {
            res.status = true
            res.message = res.message
            onClear()
        } else {
            res.status = false
            res.message = resApi.Message
        }
        return res
    }

    const onDelete = async (item) => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: undefined
        }
        if (item.id) {
            let resApi = await AddvanceSettingAPI.deleteMessageTemplate(item!.id)
            if (resApi.Status) {
                res.status = true
                res.message = res.message
            } else {
                res.status = false
                res.message = resApi.Message
            }
        }
        return res
    }

    const getDetailUnit = async (id) => {
        let resDetail = await AddvanceSettingAPI.getMessageTemplateDetail(id)
        if (resDetail.Status) {
            return resDetail.Data.data;
        }
        return undefined;
    }

    useMemo(() => {
        if (isCreate) {
            if (!itemUpdate) {
                setData(new DataCreateMessagTemplateModel())
            } else {
                initDataUpdate(itemUpdate);
            }
        }
    }, [itemUpdate, isCreate])


    return {
        data: data,
        onSubmit: onSubmit,
        onClear: onClear,
        onUpdate: onUpdate,
        initDataUpdate: initDataUpdate,
        onDelete: onDelete
    }
}

