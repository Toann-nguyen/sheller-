import { makeObservable, observable } from "mobx";
import { observer } from "mobx-react";
import React, { useEffect } from "react";
import { AddvanceSettingAPI, NotificationDataEvent, NotificationSettingCategory } from "../../../based/servers";
import { ResponseUseCase } from "../../../models";

export type NotificationSettingContextType = {
    filter: FilterNotificatinoType
    cateagories: NotificationSettingCategory[]
    onRefresh: () => Promise<void>
    createDataEvent: (data) => Promise<ResponseUseCase<any>>;
    updateDataEvent: (data) => Promise<ResponseUseCase<any>>;
    deleteDataEvent: (data) => Promise<ResponseUseCase<any>>;
    loading: boolean
}

class FilterNotificatinoType {
    @observable query?: string = undefined
    constructor() {
        makeObservable(this)
    }
}

interface IProviderProps {
    children: React.ReactNode
}

export const useNotificationSettingContext = () => {
    return React.useContext(NotificationSettingContext)
}

export const NotificationSettingContext = React.createContext<NotificationSettingContextType>({
    cateagories: [],
    filter: new FilterNotificatinoType(),
    onRefresh: () => new Promise(() => { }),
    createDataEvent: (data) => new Promise(() => { }),
    updateDataEvent: (data) => new Promise(() => { }),
    deleteDataEvent: (data) => new Promise(() => { }),
    loading: false
})
export const NotificationSettingProvider = observer(({ children }: IProviderProps) => {
    const [cateagories, setCateagories] = React.useState<NotificationSettingCategory[]>([])
    const [loading, setLoading] = React.useState<boolean>(false)
    const filter = new FilterNotificatinoType()
    useEffect(() => {
        onRefresh()
    }, [])

    const onRefresh = async () => {
        setLoading(true)
        await initData()
        setLoading(false)
    }

    const getNotificationEvent = async () => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }
        let resApi = await AddvanceSettingAPI.getListNotifcationEvent()
        if (resApi.Status) {
            res.status = true
            res.message = resApi.Message
            res.data = resApi.Data.data
        }
        return res
    }
    const getNotificationDataEvent = async () => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }
        let resApi = await AddvanceSettingAPI.getNotificationDataEvent()
        if (resApi.Status) {
            res.status = true
            res.message = resApi.Message
            res.data = resApi.Data.data
        }
        return res
    }

    const createDataEvent = async (data: NotificationDataEvent) => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }
        let params = {
            "title": data.title,
            "notification_event_id": data.notification_event_id,
            "notification_template_id": data.notification_template_id,
            "role_id": data.role_id,
            "status": data.status,
            "send_reminder_befores": data.is_remid_before
                ? data.send_reminder_befores.map(el => {
                    return {
                        "value": el.value,
                        "type": el.type
                    }
                })
                : null
        }

        let resApi = await AddvanceSettingAPI.createDataEvent(params)
        if (resApi.Status) {
            res.status = true
            res.message = resApi.Message
            res.data = resApi.Data.data
        }
        res.message = resApi.Message
        return res
    }
    const updateDataEvent = async (data: NotificationDataEvent) => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }
        let params = {
            "title": data.title,
            "notification_event_id": data.notification_event_id,
            "notification_template_id": data.notification_template_id,
            "role_id": data.role_id,
            "status": data.status,
            "send_reminder_befores": data.is_remid_before
                ? data.send_reminder_befores.map(el => {
                    return {
                        "value": el.value,
                        "type": el.type
                    }
                })
                : null
        }

        let resApi = await AddvanceSettingAPI.updateDataEvent(data.id, params)
        if (resApi.Status) {
            res.status = true
            res.message = resApi.Message
            res.data = resApi.Data.data
        }
        res.message = resApi.Message
        return res
    }
    const deleteDataEvent = async (data: NotificationDataEvent) => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }

        let resApi = await AddvanceSettingAPI.deleteDataEvent(data.id)
        if (resApi.Status) {
            res.status = true
            res.message = resApi.Message
            res.data = resApi.Data.data
        }
        res.message = resApi.Message
        return res
    }

    const initData = async () => {
        let detail = await getNotificationEvent()
        let categories: NotificationSettingCategory[] = [];
        if (detail.status) {
            detail.data.forEach((item) => {
                let findCategory = categories.find(e => e.type == item.type)
                if (findCategory) {
                    findCategory.actionGroup?.push(item)
                } else {
                    let newCategory = new NotificationSettingCategory()
                    newCategory.type = item.type
                    newCategory.actionGroup = [item]
                    categories.push(newCategory)
                }
            })
        }

        let dataEvent = await getNotificationDataEvent()
        if (dataEvent.status) {
            categories.forEach((item, index) => {
                item.actionGroup?.forEach(element => {
                    let listDataEvent = dataEvent.data?.filter(e => e.notification_event_id == element.id)
                    let dataRemoveDuplicate = removeDuplicatesAndGetLatestItems(listDataEvent)
                    element.dataEventList = dataRemoveDuplicate?.map(el => {
                        let newDataEvent = new NotificationDataEvent()
                        newDataEvent.is_remid_before = element.is_remid_befor
                        let clone = Object.assign(newDataEvent, el)
                        return clone
                    })
                })
            });
        }
        setCateagories(categories)
    }

    function removeDuplicatesAndGetLatestItems(array) {
        const map = new Map();
        array.forEach(item => {
            const key = item.role_id;
            if (!map.has(key) || new Date(item.created_at!) > new Date(map.get(key).created_at)) {
                map.set(key, item);
            }
        });
        const resultArray = Array.from(map.values());
        return resultArray;
    }


    return (
        <NotificationSettingContext.Provider value={{
            createDataEvent,
            updateDataEvent,
            deleteDataEvent,
            cateagories,
            onRefresh,
            loading,
            filter
        }}>
            {children}
        </NotificationSettingContext.Provider>
    )
})