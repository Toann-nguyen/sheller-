import { makeAutoObservable, observable } from 'mobx';
import { observer } from "mobx-react";
import moment from 'moment';
import React from "react";
import { StatusSortProductList, TYPE_DATE } from "../../../based/assets";
import { IBaseContextType, useBaseContextProvider } from "../../../based/context";
import { AUTOMATIC_ORDER_STATUS, AutomaticOrderModel } from '../../../models';
import { AutomaticOrderUsecase } from '../usecase';

export class AutomaticOrderContextType extends IBaseContextType<AutomaticOrderModel, FilterAutomaticType> {

}

class StatusFilterType {
    @observable type!: StatusSortProductList
    @observable start?: string
    @observable end?: string
    @observable typeTime?: TYPE_DATE
    constructor() {
        makeAutoObservable(this)
    }
}

export class FilterAutomaticType {
    @observable is_active?: AUTOMATIC_ORDER_STATUS
    @observable sort?: string = '-' + StatusSortProductList.created_at
    @observable types: StatusFilterType[] = [
        {
            type: StatusSortProductList.created_at,
            start: moment().add('month', -3).startOf('month').format('DD-MM-YYYY'),
            end: moment().endOf('month').format('DD-MM-YYYY')
        },
        {
            type: StatusSortProductList.callback_at,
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

export const AutomaticOrderContext = React.createContext<AutomaticOrderContextType | null>(null)
export const AutomaticOrderContextProvider = observer(({ children }: IProviderProps) => {
    const context = useBaseContextProvider<FilterAutomaticType, AutomaticOrderModel>(
        new FilterAutomaticType(),
        request,
        deleteRequest
    )
    React.useEffect(() => {
        context.onRefresh()
    }, [])

    async function request(
        filter: FilterAutomaticType,
        index,
        pageSize
    ): Promise<{ count: number; offset: number; list: AutomaticOrderModel[] }> {
        const uc = new AutomaticOrderUsecase()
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

    async function deleteRequest(
        dataSelect: AutomaticOrderModel[]
    ): Promise<{ count: number; list: AutomaticOrderModel[]; offset: number }> {
        const uc = new AutomaticOrderUsecase()
        let id_delete: (number | string | undefined)[] = []
        dataSelect.forEach((x) => {
            id_delete = [...id_delete, x.id]
        })
        return await uc.deleteInternal({ ids: id_delete.toString() })
    }

    return (
        <AutomaticOrderContext.Provider value={{
            ...context
        }}>
            {children}
        </AutomaticOrderContext.Provider>
    )
})