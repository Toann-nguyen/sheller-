import { makeAutoObservable, observable } from 'mobx';
import { observer } from "mobx-react";
import moment from 'moment';
import React from "react";
import { StatusAdvance, TYPE_DATE } from "../../../based/assets";
import { IBaseContextType, useBaseContextProvider } from "../../../based/context";
import { NOTIFICATION_TEMPLATE_STATUS, NotificationTemplateModel } from '../../../models';
import { NotificationTemplateUsecase } from '../usecase';

export class NotificationTemplateContextType extends IBaseContextType<NotificationTemplateModel, FilterUnitType> {

}

class StatusFilterType {
    @observable type!: StatusAdvance
    @observable start?: string
    @observable end?: string
    @observable typeTime?: TYPE_DATE
    constructor() {
        makeAutoObservable(this)
    }
}

class FilterUnitType {
    @observable status?: number = NOTIFICATION_TEMPLATE_STATUS.ACTIVE
    @observable sort?: string = '-' + StatusAdvance.created_at
    @observable types: StatusFilterType[] = [
        {
            type: StatusAdvance.created_at,
            start: moment().add('month', -3).startOf('month').format('DD-MM-YYYY'),
            end: moment().endOf('month').format('DD-MM-YYYY')
        },
    ]
    constructor() {
        makeAutoObservable(this)
    }
}

interface IProviderProps {
    children: React.ReactNode
}

export const NotificationTemplateContext = React.createContext<NotificationTemplateContextType | null>(null)
export const NotificationTemplateProvider = observer(({ children }: IProviderProps) => {
    const context = useBaseContextProvider<FilterUnitType, NotificationTemplateModel>(
        new FilterUnitType(),
        request,
    )
    React.useEffect(() => {
        context.onRefresh()
    }, [])

    async function request(
        filter: FilterUnitType,
        index,
        pageSize
    ): Promise<{ count: number; offset: number; list: NotificationTemplateModel[] }> {
        const uc = new NotificationTemplateUsecase()

        return await uc.fetchInternal(
            {
                ...filter,
                // [filter.types[0].type]: `${filter.types[0].start}${String(',')}${filter.types[0].end}`
            },
            index,
            pageSize
        )
    }

    return (
        <NotificationTemplateContext.Provider value={{
            ...context
        }}>
            {children}
        </NotificationTemplateContext.Provider>
    )
})