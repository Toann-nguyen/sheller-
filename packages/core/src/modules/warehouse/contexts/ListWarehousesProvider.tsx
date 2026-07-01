import { makeObservable, observable } from 'mobx'
import { observer } from 'mobx-react'
import * as React from 'react'
import { StatusWarehouse } from '../../../based/assets'
import { IBaseContextType, useBaseContextProvider } from '../../../based/context'
import { WarehouseAPI } from '../../../based/servers'
import { IWarehouseAddress } from '../../../models'
import { ListWarehousesUseCase } from '../usecase'

export class ListWarehousesContextType extends IBaseContextType<IWarehouseAddress, FilterWarehouseListType> {
    onUpdateDefault!: (id, value) => void;
    onUpdateActive!: (id, value) => void;
}

export class FilterWarehouseListType {
    @observable is_active?: number = 1;
    @observable sort?: string = '+' + StatusWarehouse.name;

    constructor() {
        makeObservable(this)
    }
}

interface IProviderProps {
    children: React.ReactChild
}

export const ListWarehousesContext = React.createContext<ListWarehousesContextType | null>(null)
const ListWarehousesProvider = observer(({ children }: IProviderProps) => {
    const context = useBaseContextProvider<FilterWarehouseListType, IWarehouseAddress>(
        new FilterWarehouseListType(),
        request
    )
    const [itemUpdate, setItemUpdate] = React.useState<IWarehouseAddress>()
    React.useEffect(() => {
        context.onRefresh()
    }, [])

    async function request(
        filter: FilterWarehouseListType,
        index,
        pageSize
    ): Promise<{ count: number; list: IWarehouseAddress[]; offset: number }> {
        const uc = new ListWarehousesUseCase()

        return await uc.fetchInternal(
            { ...filter },
            index,
            pageSize
        )
    }

    const onUpdateDefault = async (id, value): Promise<any> => {
        let res = {
            status: false,
            data: undefined,
            message: "",
        }

        let param = {
            is_default: value
        }

        let resApi = await WarehouseAPI.updateWarehouse(id, param)
        if (resApi.Status) {
            res.status = true;
            res.message = resApi.Message;
            return res;
        }
        res.message = resApi.Message;
        return res;
    }

    const onUpdateActive = async (id, value): Promise<any> => {
        let res = {
            status: false,
            data: undefined,
            message: "",
        }

        let param = {
            is_active: value
        }

        let resApi = await WarehouseAPI.updateWarehouse(id, param)
        if (resApi.Status) {
            res.status = true;
            res.message = resApi.Message;
            return res;
        }
        res.message = resApi.Message;
        return res;
    }

    return <ListWarehousesContext.Provider value={{
        ...context,
        itemUpdate,
        onUpdateDefault,
        onUpdateActive,
        setItemUpdate
    }}>
        {children}
    </ListWarehousesContext.Provider>
})
export { ListWarehousesProvider }

