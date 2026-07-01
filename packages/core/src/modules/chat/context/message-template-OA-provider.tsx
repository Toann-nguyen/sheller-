import { makeObservable, observable } from 'mobx';
import { observer } from 'mobx-react';
import * as React from 'react';
import { StatusSortWarehouse, TYPE_DATE } from '../../../based/assets';
import { IBaseContextType, useBaseContextProvider } from '../../../based/context';
import { MESSAGE_TEMPLATE_STATUS, TemplateOaModel } from '../../../models';
import { TemplateOaUseCase } from '../usecase/profile-oa-usecase';
import { useManagementMessageTemplateOAContext } from './management-message-template-oa-state';



class StatusFilterType {
    @observable type!: StatusSortWarehouse
    @observable start?: string
    @observable end?: string
    @observable typeTime?: TYPE_DATE
    constructor() {
        makeObservable(this)
    }
}

export class MessageTemplateOAContextType extends IBaseContextType<TemplateOaModel, FilterMessageTemplateOAType> {
}

export class FilterMessageTemplateOAType {
    @observable status: MESSAGE_TEMPLATE_STATUS = MESSAGE_TEMPLATE_STATUS.ALL
    @observable sort?: string = '-' + StatusSortWarehouse.created_at

    constructor() {
        makeObservable(this)
    }
}

interface IProviderProps {
    children: React.ReactChild;
    type: MESSAGE_TEMPLATE_STATUS
}

export const MessageTemplateOAContext = React.createContext<MessageTemplateOAContextType | null>(null)
export const MessageTemplateOAProvider = observer(({ type, children }: IProviderProps) => {
    const { isRefreshing, filter: filterDate, } = useManagementMessageTemplateOAContext()
    const context = useBaseContextProvider<FilterMessageTemplateOAType, TemplateOaModel>(
        new FilterMessageTemplateOAType(),
        request
    )

    React.useEffect(() => {
        context.onRefresh()
    }, [])

    React.useEffect(() => {
        if (isRefreshing) {
            context.onRefresh()
        }
    }, [isRefreshing])

    React.useEffect(() => {
        context.onRefresh()
    }, [filterDate?.start, filterDate?.end])

    async function request(
        filter: FilterMessageTemplateOAType,
        index,
        pageSize
    ): Promise<{ count: number; list: any[]; offset: number }> {
        const uc = new TemplateOaUseCase()
        const newFilter = JSON.parse(JSON.stringify(filter));
        if (type === MESSAGE_TEMPLATE_STATUS.ALL) {
            newFilter.status = null
        } else {
            newFilter.status = type
        }
        return await uc.fetchInternal(
            {
                ...newFilter,
            },
            index,
            pageSize
        )
    }

    return (
        <MessageTemplateOAContext.Provider
            value={{
                ...context,
            }}
        >
            {children}
        </MessageTemplateOAContext.Provider>
    )
})
