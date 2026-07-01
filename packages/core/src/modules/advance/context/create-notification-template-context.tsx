import { makeAutoObservable, observable } from 'mobx';
import { observer } from "mobx-react";
import moment from 'moment';
import React, { useContext, useState } from "react";
import { AddvanceSettingAPI } from '../../../based/servers';
import { ManageUnitModel, NOTIFICATION_TEMPLATE_STATUS, ResponseUseCase } from '../../../models';

export class DataCreateNotificationTemplateModel {
    @observable id?: string = "";
    @observable name: string = "";
    @observable created_at: moment.Moment = moment();
    @observable status: number = NOTIFICATION_TEMPLATE_STATUS.ACTIVE;
    @observable description?: string = "";
    @observable template_text?: string = "";
    @observable error_name?: string = "";
    @observable error_tempalte_text?: string = "";

    constructor() {
        makeAutoObservable(this)
    }
}

export const CreateNotificationTemplateContext = React.createContext<CreateNotificationTemplateContextType>({
    data: new DataCreateNotificationTemplateModel(),
    onSubmit: () => new Promise<any>(() => { }),
    onUpdate: () => new Promise<any>(() => { }),
    onClear: () => { },
    initDataUpdate: (unitUpdate: ManageUnitModel) => { " " },
    onDelete: (id) => new Promise<any>(() => { }),
})

export type CreateNotificationTemplateContextType = {
    data: DataCreateNotificationTemplateModel
    onSubmit: () => Promise<any>
    onUpdate: () => Promise<any>
    onClear: () => void
    initDataUpdate: (unitUpdate: ManageUnitModel) => void
    onDelete: (id) => Promise<any>
}

export function useCreateNotificationTemplateContext(): CreateNotificationTemplateContextType {
    return useContext(CreateNotificationTemplateContext)
}

interface IProps {
    children: React.ReactNode
}

export const CreateNotificationTemplateProvider = observer(({ children }: IProps) => {
    const zoomUsValue = useProviderNoTificationSetting()
    return <CreateNotificationTemplateContext.Provider value={zoomUsValue}>{children}</CreateNotificationTemplateContext.Provider>
})

function useProviderNoTificationSetting(): CreateNotificationTemplateContextType {
    const [data, setData] = useState<DataCreateNotificationTemplateModel>(new DataCreateNotificationTemplateModel())

    const initDataUpdate = async (unitUpdate) => {
        // let resDetail = await getDetailUnit(unitUpdate.id);
        data.id = unitUpdate.id;
        data.name = unitUpdate.name;
        data.status = unitUpdate.status;
        data.description = unitUpdate.description;
        data.template_text = unitUpdate.template_text;
        data.error_name = "";
        data.error_tempalte_text = ""
    }

    const onClear = () => {
        setData(new DataCreateNotificationTemplateModel())
    }
    const onSubmit = async (): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: undefined
        }
        let params = {
            name: data.name,
            status: data.status,
            description: data.template_text,
            template_text: data.template_text,
        }

        let resApi = await AddvanceSettingAPI.createNotificationTemplate(params)
        if (resApi.Status) {
            res.status = true
            res.message = resApi.Message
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
        if (data?.id) {
            let params = {
                name: data.name,
                status: data.status,
                description: data.template_text,
                template_text: data.template_text,
            }
            let resApi = await AddvanceSettingAPI.updateNotificationTemplate(data!.id, params)
            if (resApi.Status) {
                res.status = true
                res.message = resApi.Message
                onClear()
            } else {
                res.status = false
                res.message = resApi.Message
            }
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
            let resApi = await AddvanceSettingAPI.deleteNotificationTemplate(item!.id)
            if (resApi.Status) {
                res.status = true
                res.message = resApi.Message
            } else {
                res.status = false
                res.message = resApi.Message
            }
        }
        return res
    }

    return {
        data: data,
        onSubmit: onSubmit,
        onClear: onClear,
        onUpdate: onUpdate,
        initDataUpdate: initDataUpdate,
        onDelete: onDelete
    }
}

