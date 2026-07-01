import { makeObservable, observable } from "mobx"
import { observer } from "mobx-react"
import React from "react"
import { StatusSortWarehouse } from "../../../based/assets"
import { IBaseContextType, useBaseContextProvider } from "../../../based/context"
import { DeviceRFIDModel } from "../../../models/device-rfid-model"
import { ManagerDeviceRFIDUseCase } from "../usecase"


interface IProviderProps {
    children?: React.ReactNode;
}

export class FilterManagerDeviceRFIDType {
    @observable sort?: string = '-' + StatusSortWarehouse.created_at // "+"/"-" +  StatusSortContact
    @observable query?: string = ''
    constructor() {
        makeObservable(this)
    }
}

export class ManagerDeviceRFIDContextType extends IBaseContextType<DeviceRFIDModel, FilterManagerDeviceRFIDType> {
    setCreateOrUpdate?: (value: boolean) => void
}

export const ManagerDeviceRFIDContext = React.createContext<ManagerDeviceRFIDContextType | null>(null);

export const ManagerDeviceRFIDProvider = observer(({ children }: IProviderProps) => {
    const context = useBaseContextProvider<FilterManagerDeviceRFIDType, DeviceRFIDModel>(
        new FilterManagerDeviceRFIDType(),
        request
    )

    React.useEffect(() => {
        context.onRefresh()
    }, []);

    async function request(
        filter: FilterManagerDeviceRFIDType,
        index,
        pageSize
    ): Promise<{ count: number; list: DeviceRFIDModel[]; offset: number }> {
        const uc = new ManagerDeviceRFIDUseCase();
        return await uc.fetchInternal(
            {
                ...filter,
            },
            index,
            pageSize
        )
    }

    return <ManagerDeviceRFIDContext.Provider value={{ ...context }}>
        {children}
    </ManagerDeviceRFIDContext.Provider>
})