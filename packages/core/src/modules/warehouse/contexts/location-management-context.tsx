import { makeObservable, observable } from 'mobx'
import { observer } from 'mobx-react'
import * as React from 'react'
import { StatusWarehouse } from '../../../based/assets'
import { IBaseContextType, useBaseContextProvider } from '../../../based/context'
import { WarehouseAPI } from '../../../based/servers'
import { IPOS, IWarehouseAddress, WarehouseLocationModel } from '../../../models'
import { LocationInStoreOrWarehouseListUseCase } from '../usecase'

export class LocationManagementContextType extends IBaseContextType<WarehouseLocationModel, FilterLocationManagementType> {
  onUpdateActive!: (id, value) => void;
}

export class FilterLocationManagementType {
  @observable warehouse?: IWarehouseAddress[] = [];
  @observable warehouse_id?: string;
  @observable store_id?: string;
  @observable stores?: IPOS[] = [];
  @observable sort?: string = '-' + StatusWarehouse.name;
  constructor() {
    makeObservable(this)
  }
}

interface IProviderProps {
  children: React.ReactNode;
  type: "pose" | "warehouse";
}

export const LocationManagementContext = React.createContext<LocationManagementContextType | null>(null)
const LocationManagementProvider = observer(({ children, type }: IProviderProps) => {

  const context = useBaseContextProvider<FilterLocationManagementType, WarehouseLocationModel>(
    new FilterLocationManagementType(),
    request
  )
  React.useEffect(() => {
    context.onRefresh()
  }, [])

  async function request(
    filter: FilterLocationManagementType,
    index,
    pageSize
  ): Promise<{ count: number; list: WarehouseLocationModel[]; offset: number }> {
    const uc = new LocationInStoreOrWarehouseListUseCase()
    let object_id;
    if (type === "pose") {
      object_id = filter.store_id
    } else {
      object_id = filter.warehouse_id
    }
    return await uc.fetchInternal(
      {
        ...filter,
        object_type: type,
        object_id: object_id,
      },
      index,
      pageSize
    )
  }

  const onUpdateActive = async (id, value): Promise<any> => {
    let res = {
      status: false,
      data: undefined,
      message: "",
    }

    let param = {
      is_active: value,

    }

    let resApi = await WarehouseAPI.updatePositionInStoreOrWarehouse(id, param)
    if (resApi.Status) {
      res.status = true;
      res.message = resApi.Message;
      return res;
    }
    res.message = resApi.Message;
    return res;
  }

  return <LocationManagementContext.Provider value={{ ...context, onUpdateActive }}>{children}</LocationManagementContext.Provider>
})
export { LocationManagementProvider }

