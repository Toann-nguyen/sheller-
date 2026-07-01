import { makeObservable, observable } from 'mobx';
import { observer } from "mobx-react";
import React from "react";
import { StatusSortProductList } from "../../../based/assets";
import { IBaseContextType, IContextFilter, useBaseContextProvider } from "../../../based/context";
import { CoreAdministrativeUnitModel } from '../../../models';
import { CoreAdministrativeUnitUseCase } from '../usecase';

export class DistrictAdministrativeUnitContextType extends IBaseContextType<CoreAdministrativeUnitModel, FilterUnitType> {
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
}

export const DistrictAdministrativeUnitContext = React.createContext<DistrictAdministrativeUnitContextType | null>(null)
export const DistrictAdministrativeUnitProvider = observer(({ children }: IProviderProps) => {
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

        return await uc.fetchDistrict(
            {
                ...filter,
            },
            index,
            pageSize
        )
    }

    return (
        <DistrictAdministrativeUnitContext.Provider value={{
            ...context
        }}>
            {children}
        </DistrictAdministrativeUnitContext.Provider>
    )
})