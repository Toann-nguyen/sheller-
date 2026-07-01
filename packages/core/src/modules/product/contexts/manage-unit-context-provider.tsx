import { makeAutoObservable, observable } from 'mobx';
import { observer } from "mobx-react";
import moment from 'moment';
import React from "react";
import { StatusSortProductList, TYPE_DATE } from "../../../based/assets";
import { IBaseContextType, useBaseContextProvider } from "../../../based/context";
import { ManageUnitModel, UNITS_STATUS } from "../../../models/manage-unit-model";
import { ManageUnitUsecase } from '../usecase';

export class ManageUnitContextType extends IBaseContextType<ManageUnitModel, FilterUnitType> {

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

class FilterUnitType {
    @observable is_active?: UNITS_STATUS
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

export const ManageUnitContext = React.createContext<ManageUnitContextType | null>(null)
export const MangeUnitContextProvider = observer(({ children }: IProviderProps) => {
    const context = useBaseContextProvider<FilterUnitType, ManageUnitModel>(
        new FilterUnitType(),
        request,
        deleteRequest
    )
    React.useEffect(() => {
        context.onRefresh()
    }, [])

    async function request(
        filter: FilterUnitType,
        index,
        pageSize
    ): Promise<{ count: number; offset: number; list: ManageUnitModel[] }> {
        const uc = new ManageUnitUsecase()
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
        dataSelect: ManageUnitModel[]
    ): Promise<{ count: number; list: ManageUnitModel[]; offset: number }> {
        const uc = new ManageUnitUsecase()
        let id_delete: (number | string | undefined)[] = []
        dataSelect.forEach((x) => {
            id_delete = [...id_delete, x.id]
        })
        return await uc.deleteInternal({ ids: id_delete.toString() })
    }

    return (
        <ManageUnitContext.Provider value={{
            ...context
        }}>
            {children}
        </ManageUnitContext.Provider>
    )
})