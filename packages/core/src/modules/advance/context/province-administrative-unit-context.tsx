import { makeObservable, observable } from 'mobx';
import { observer } from "mobx-react";
import React from "react";
import { StatusSortProductList } from "../../../based/assets";
import { IBaseContextType, IContextFilter, useBaseContextProvider } from "../../../based/context";
import { CoreAdministrativeUnitModel } from '../../../models';
import { CoreAdministrativeUnitUseCase } from '../usecase';

export class ProvinceAdministrativeUnitContextType extends IBaseContextType<CoreAdministrativeUnitModel, FilterAdminUnitType> {
}

export class FilterAdminUnitType extends IContextFilter {
    @observable sort?: string = '-' + StatusSortProductList.created_at
    constructor() {
        super()
        makeObservable(this)
    }
}

interface IProviderProps {
    children: React.ReactNode
}

export const ProvinceAdministrativeUnitContext = React.createContext<ProvinceAdministrativeUnitContextType | null>(null)
export const ProvinceAdministrativeUnitProvider = observer(({ children }: IProviderProps) => {
    const context = useBaseContextProvider<FilterAdminUnitType, CoreAdministrativeUnitModel>(
        new FilterAdminUnitType(),
        request,
    )
    React.useEffect(() => {
        context.onRefresh()
    }, [])

    async function request(
        filter: FilterAdminUnitType,
        index,
        pageSize
    ): Promise<{ count: number; offset: number; list: CoreAdministrativeUnitModel[] }> {
        const uc = new CoreAdministrativeUnitUseCase()

        return await uc.fetchProvince(
            {
                ...filter,
            },
            index,
            pageSize
        )
    }

    return (
        <ProvinceAdministrativeUnitContext.Provider value={{
            ...context
        }}>
            {children}
        </ProvinceAdministrativeUnitContext.Provider>
    )
})