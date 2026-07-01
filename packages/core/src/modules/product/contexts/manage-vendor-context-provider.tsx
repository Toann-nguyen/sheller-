import { makeAutoObservable, observable } from 'mobx';
import { observer } from "mobx-react";
import moment from 'moment';
import React from "react";
import { StatusSortProductList, TYPE_DATE } from "../../../based/assets";
import { IBaseContextType, useBaseContextProvider } from "../../../based/context";
import { ManageVendorModel, VENDOR_STATUS } from '../../../models';
import { ManageVendorUsecase } from '../usecase';

export class ManageVendorContextType extends IBaseContextType<ManageVendorModel, FilterVendorType> {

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

export class FilterVendorType {
    @observable status?: VENDOR_STATUS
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

export const ManageVendorContext = React.createContext<ManageVendorContextType | null>(null)
export const ManageVendorContextProvider = observer(({ children }: IProviderProps) => {
    const context = useBaseContextProvider<FilterVendorType, ManageVendorModel>(
        new FilterVendorType(),
        request
    )
    React.useEffect(() => {
        context.onRefresh()
    }, [])

    async function request(
        filter: FilterVendorType,
        index,
        pageSize
    ): Promise<{ count: number; offset: number; list: ManageVendorModel[] }> {
        const uc = new ManageVendorUsecase()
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
        <ManageVendorContext.Provider value={{
            ...context
        }}>
            {children}
        </ManageVendorContext.Provider>
    )
})