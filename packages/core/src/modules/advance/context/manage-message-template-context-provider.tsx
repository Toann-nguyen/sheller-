import { makeAutoObservable, observable } from 'mobx';
import { observer } from "mobx-react";
import moment from 'moment';
import React from "react";
import { StatusAdvance, TYPE_DATE } from "../../../based/assets";
import { IBaseContextType, useBaseContextProvider } from "../../../based/context";
import { ManageMessagTemplateModel, MESSAGTEMPLATE_STATUS } from '../../../models';
import { ManageMessagTemplateUsecase } from '../usecase/manage-message-template-usecase';

export class ManageMessagTemplateContextType extends IBaseContextType<ManageMessagTemplateModel, FilterMessagTemplateType> {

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

export class FilterMessagTemplateType {
    @observable status?: MESSAGTEMPLATE_STATUS
    @observable sort?: string = '-' + StatusAdvance.created_at
    @observable types: StatusFilterType[] = [
        {
            type: StatusAdvance.created_at,
            start: moment().add('month', -3).startOf('month').format('DD-MM-YYYY'),
            end: moment().endOf('month').format('DD-MM-YYYY')
        },
        {
            type: StatusAdvance.callback_at,
            start: moment().add('year', -2).format('DD-MM-YYYY'),
            end: moment().add('year', 2).format('DD-MM-YYYY'),
            typeTime: TYPE_DATE.ALL
        }
    ]
    constructor() {
        makeAutoObservable(this)
    }
}

interface IProviderProps {
    children: React.ReactNode
}

export const ManageMessagTemplateContext = React.createContext<ManageMessagTemplateContextType | null>(null)
export function useManageMessagTemplateContext(): ManageMessagTemplateContextType {
    return React.useContext(ManageMessagTemplateContext) as ManageMessagTemplateContextType
}

export const ManageMessagTemplateContextProvider = observer(({ children }: IProviderProps) => {
    const context = useBaseContextProvider<FilterMessagTemplateType, ManageMessagTemplateModel>(
        new FilterMessagTemplateType(),
        request,
    )
    React.useEffect(() => {
        context.onRefresh()
    }, [])

    async function request(
        filter: FilterMessagTemplateType,
        index,
        pageSize
    ): Promise<{ count: number; offset: number; list: ManageMessagTemplateModel[] }> {
        const uc = new ManageMessagTemplateUsecase()
        if (filter.types[1].typeTime !== TYPE_DATE.ALL) {
            filter[filter.types[1].type] = `${filter.types[1].start}${String(',')}${filter.types[1].end}`
        } else {
            filter[filter.types[1].type] = undefined
        }
        return await uc.fetchInternal(
            {
                ...filter,
                [filter.types[0].type]: `${filter.types[0].start}${String(',')}${filter.types[0].end}`
            },
            index,
            pageSize
        )
    }

    return (
        <ManageMessagTemplateContext.Provider value={{
            ...context
        }}>
            {children}
        </ManageMessagTemplateContext.Provider>
    )
})