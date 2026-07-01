import { makeAutoObservable, observable } from 'mobx';
import { observer } from "mobx-react";
import moment from 'moment';
import React from "react";
import { StatusSortProductList, TYPE_DATE } from "../../../based/assets";
import { IBaseContextType, useBaseContextProvider } from "../../../based/context";
import { GAURANTEE_STATUS, ManageGauranteeModel } from '../../../models';
import { ManageGauranteeUsecase } from '../usecase';

export class ManageGauranteeContextType extends IBaseContextType<ManageGauranteeModel, FilterGauranteeType> {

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

export class FilterGauranteeType {
    @observable is_active?: GAURANTEE_STATUS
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

export const ManageGauranteeContext = React.createContext<ManageGauranteeContextType | null>(null)
export const ManageGauranteeProvider = observer(({ children }: IProviderProps) => {
    const context = useBaseContextProvider<FilterGauranteeType, ManageGauranteeModel>(
        new FilterGauranteeType(),
        request
    )
    React.useEffect(() => {
        context.onRefresh()
    }, [])

    async function request(
        filter: FilterGauranteeType,
        index,
        pageSize
    ): Promise<{ count: number; offset: number; list: ManageGauranteeModel[] }> {
        const uc = new ManageGauranteeUsecase()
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
        <ManageGauranteeContext.Provider value={{
            ...context
        }}>
            {children}
        </ManageGauranteeContext.Provider>
    )
})