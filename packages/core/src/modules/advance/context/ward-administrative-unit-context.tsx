import { makeObservable, observable } from 'mobx';
import { observer } from "mobx-react";
import React from "react";
import { StatusSortProductList } from "../../../based/assets";
import { IBaseContextType, IContextFilter, useBaseContextProvider } from "../../../based/context";
import { CoreAdministrativeUnitModel } from '../../../models';
import { CoreAdministrativeUnitUseCase } from '../usecase';

export class WardAdministrativeUnitContextType extends IBaseContextType<CoreAdministrativeUnitModel, FilterUnitType> {
}

class FilterUnitType extends IContextFilter {
    @observable sort?: string = '-' + StatusSortProductList.created_at
    constructor() {
        super()
        makeObservable(this)
    }
}

interface IProviderProps {
    children: React.ReactNode
    district_gso_id?: number
}

export const WardAdministrativeUnitContext = React.createContext<WardAdministrativeUnitContextType | null>(null)
export const WardAdministrativeUnitProvider = observer(({ children, district_gso_id }: IProviderProps) => {
    const context = useBaseContextProvider<FilterUnitType, CoreAdministrativeUnitModel>(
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
    ): Promise<{ count: number; offset: number; list: CoreAdministrativeUnitModel[] }> {
        const uc = new CoreAdministrativeUnitUseCase()

        return await uc.fetchWard(
            {
                ...filter,
                district_gso_id: district_gso_id ? district_gso_id : ""
            },
            index,
            pageSize,

        )
    }

    return (
        <WardAdministrativeUnitContext.Provider value={{
            ...context
        }}>
            {children}
        </WardAdministrativeUnitContext.Provider>
    )
})