import { makeObservable, observable, runInAction } from 'mobx'
import { observer } from 'mobx-react'
import moment from 'moment'
import * as React from 'react'
import { StatusSortWarehouse, TYPE_DATE } from '../../../based/assets'
import { IBaseContextType, useBaseContextProvider } from '../../../based/context'
import { INVENTORY_IMPORT_STATUS, IUser, IWarehouseAddress, ImportWarehouseModel, REASON_IMPORT_TYPE, VendorModel } from '../../../models'
import { Warehouse2UseCase } from '../usecase/warehouse2-usecase'
import { useManagementImportWarehousesContext } from './management-import-state-context'

export class StatusFilterType {
  @observable type!: StatusSortWarehouse;
  @observable start?: string;
  @observable end?: string;
  @observable typeTime?: TYPE_DATE;
  constructor() {
    makeObservable(this);
  }
}

export class ImportWarehouseContextType extends IBaseContextType<ImportWarehouseModel, FilterWarehouseType> {
  onAddDataFromCreate!: (value) => void;
}

export class FilterWarehouseType {
  @observable status: INVENTORY_IMPORT_STATUS[] = [INVENTORY_IMPORT_STATUS.STATUS_NEW, INVENTORY_IMPORT_STATUS.STATUS_IN_PROGRESS, INVENTORY_IMPORT_STATUS.STATUS_FINISHED, INVENTORY_IMPORT_STATUS.STATUS_CANCELED, INVENTORY_IMPORT_STATUS.STATUS_DRAFT]
  @observable deliver_man_id?: string;
  @observable users?: IUser[] = [];
  @observable export_by_id?: string = undefined
  @observable created_by_id?: string = undefined
  @observable transfer_to_warehouse_id?: string = undefined
  @observable users_created?: IUser[] = [];
  @observable users_export?: IUser[] = [];
  @observable user_ship?: IUser[] = [];
  @observable receive_by_id?: string = undefined
  @observable sort?: string = '-' + StatusSortWarehouse.created_at // "+"/"-" +  StatusSortContact
  @observable warehouse?: IWarehouseAddress[] = [];
  @observable vendor_id?: string = undefined;
  @observable vendors?: VendorModel[] = [];
  @observable types: StatusFilterType[] = [{
    type: StatusSortWarehouse.created_at,
    start: moment().add('month', -3).startOf('month').format('DD-MM-YYYY'),
    end: moment().endOf('month').format('DD-MM-YYYY'),
  },
  {
    type: StatusSortWarehouse.callback_at,
    start: moment().add('year', -2).format('DD-MM-YYYY'),
    end: moment().add('year', 2).format('DD-MM-YYYY'),
    typeTime: TYPE_DATE.ALL
  },
  ]
  constructor() {
    makeObservable(this)
  }
}

interface IProviderProps {
  children: React.ReactChild
  types: REASON_IMPORT_TYPE[]
}

export const ImportWarehouseContext = React.createContext<ImportWarehouseContextType | null>(null)
const ImportWarehouseProvider = observer(({ children, types }: IProviderProps) => {
  const { isRefreshing, filter: filterDate, } = useManagementImportWarehousesContext()
  const context = useBaseContextProvider<FilterWarehouseType, ImportWarehouseModel>(
    new FilterWarehouseType(),
    request
  )
  const [itemUpdate, setItemUpdate] = React.useState<ImportWarehouseModel>()

  const onAddDataFromCreate = (item) => {
    runInAction(() => {
      context.data = [item, ...context.data];
    })
  }

  React.useEffect(() => {
    if (isRefreshing) {
      context.onRefresh()
    }
  }, [isRefreshing])

  React.useEffect(() => {
    context.onRefresh()
  }, [filterDate?.start, filterDate?.end])

  async function request(
    filter: FilterWarehouseType,
    index,
    pageSize
  ): Promise<{ count: number; list: ImportWarehouseModel[]; offset: number }> {
    const uc = new Warehouse2UseCase()
    const newFilter = JSON.parse(JSON.stringify(filter));
    // if (newFilter.types[1].typeTime !== TYPE_DATE.ALL) {
    //   newFilter[newFilter.types[1].type] = `${newFilter.types[1].start}${String(",")}${newFilter.types[1].end}`
    // }
    // else {
    //   newFilter[newFilter.types[1].type] = undefined;
    // }
    if (!types.includes(REASON_IMPORT_TYPE.ALL)) {
      newFilter.reason_type = types.join(",");
    }
    if (newFilter.status) {
      newFilter.status = newFilter.status.join(",") as any;
    }


    return await uc.fetchInternal(
      {
        ...newFilter,
        [StatusSortWarehouse.created_at]: `${filterDate?.start}${String(",")}${filterDate?.end}`,
      },
      index,
      pageSize
    )
  }

  return <ImportWarehouseContext.Provider value={{
    ...context,
    onAddDataFromCreate,
    itemUpdate,
    setItemUpdate
  }}>
    {children}
  </ImportWarehouseContext.Provider>
})
export { ImportWarehouseProvider }

