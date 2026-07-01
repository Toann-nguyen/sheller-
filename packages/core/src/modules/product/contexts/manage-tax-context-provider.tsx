import { makeAutoObservable, observable } from 'mobx';
import { observer } from "mobx-react";
import moment from 'moment';
import React from "react";
import { StatusSortProductList, TYPE_DATE } from "../../../based/assets";
import { IBaseContextType, useBaseContextProvider } from "../../../based/context";
import { ManageTaxModel, TAX_STATUS } from '../../../models';
import { ManageTaxUsecase } from '../usecase/manage-tax-usecase';

export class ManageTaxContextType extends IBaseContextType<ManageTaxModel, FilterTaxType> {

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

export class FilterTaxType {
    @observable status?: TAX_STATUS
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

export const ManageTaxContext = React.createContext<ManageTaxContextType | null>(null)
export function useManageTaxContext(): ManageTaxContextType {
    return React.useContext(ManageTaxContext) as ManageTaxContextType
}

export const ManageTaxContextProvider = observer(({ children }: IProviderProps) => {
    const context = useBaseContextProvider<FilterTaxType, ManageTaxModel>(
        new FilterTaxType(),
        request,
        deleteRequest
    )
    React.useEffect(() => {
        context.onRefresh()
    }, [])

    async function request(
        filter: FilterTaxType,
        index,
        pageSize
    ): Promise<{ count: number; offset: number; list: ManageTaxModel[] }> {
        const uc = new ManageTaxUsecase()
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
        dataSelect: ManageTaxModel[]
    ): Promise<{ count: number; list: ManageTaxModel[]; offset: number }> {
        const uc = new ManageTaxUsecase()
        let id_delete: (number | string | undefined)[] = []
        dataSelect.forEach((x) => {
            id_delete = [...id_delete, x.id]
        })
        return await uc.deleteInternal(id_delete)
    }

    return (
        <ManageTaxContext.Provider value={{
            ...context
        }}>
            {children}
        </ManageTaxContext.Provider>
    )
})