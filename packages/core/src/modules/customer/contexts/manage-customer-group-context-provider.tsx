import { makeAutoObservable, observable } from 'mobx';
import { observer } from "mobx-react";
import moment from 'moment';
import React from "react";
import { StatusSortProductList, TYPE_DATE } from "../../../based/assets";
import { IBaseContextType, useBaseContextProvider } from "../../../based/context";
import { CUSTOMER_GROUP_STATUS, ManageCustomerGroupModel } from '../../../models';
import { ManageCustomerGroupUsecase } from '../usecase/manage-customer-group-usecase';

export class ManageCustomerGroupContextType extends IBaseContextType<ManageCustomerGroupModel, FilterCustomerGroupType> {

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

export class FilterCustomerGroupType {
    @observable is_active?: CUSTOMER_GROUP_STATUS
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

export const ManageCustomerGroupContext = React.createContext<ManageCustomerGroupContextType | null>(null)
export const MangeCustomerGroupContextProvider = observer(({ children }: IProviderProps) => {
    const context = useBaseContextProvider<FilterCustomerGroupType, ManageCustomerGroupModel>(
        new FilterCustomerGroupType(),
        request,
    )
    React.useEffect(() => {
        context.onRefresh()
    }, [])

    async function request(
        filter: FilterCustomerGroupType,
        index,
        pageSize
    ): Promise<{ count: number; offset: number; list: ManageCustomerGroupModel[] }> {
        const uc = new ManageCustomerGroupUsecase()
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
        <ManageCustomerGroupContext.Provider value={{
            ...context
        }}>
            {children}
        </ManageCustomerGroupContext.Provider>
    )
})