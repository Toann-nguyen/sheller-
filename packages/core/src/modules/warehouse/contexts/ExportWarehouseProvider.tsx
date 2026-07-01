import { makeObservable, observable } from 'mobx';
import { observer } from 'mobx-react';
import moment from 'moment';
import * as React from 'react';
import { StatusSortWarehouse, TYPE_DATE } from '../../../based/assets';
import { IBaseContextType, useBaseContextProvider } from '../../../based/context';
import { ExportWarehouseModel, INVENTORY_EXPORT_STATUS, IUser, IWarehouseAddress, REASON_EXPORT_TYPE } from '../../../models';
import { ExportWareHouseUsecase } from '../usecase/export-warehouse-case';
import { useManagementExportWarehousesContext } from './management-export-state-context';

class StatusFilterType {
  @observable type!: StatusSortWarehouse
  @observable start?: string
  @observable end?: string
  @observable typeTime?: TYPE_DATE
  constructor() {
    makeObservable(this)
  }
}

export class ExportWarehouseContextType extends IBaseContextType<ExportWarehouseModel, FilterExportWarehouseType> {
}

export class FilterExportWarehouseType {
  @observable status: INVENTORY_EXPORT_STATUS[] = [INVENTORY_EXPORT_STATUS.STATUS_NEW, INVENTORY_EXPORT_STATUS.STATUS_IN_PROGRESS, INVENTORY_EXPORT_STATUS.STATUS_FINISHED, INVENTORY_EXPORT_STATUS.STATUS_CANCELED, INVENTORY_EXPORT_STATUS.STATUS_DRAFT]
  @observable export_man_id?: string = undefined
  @observable export_by_id?: string = undefined
  @observable created_by_id?: string = undefined
  @observable transfer_to_warehouse_id?: string = undefined
  @observable users?: IUser[] = []
  @observable users_created?: IUser[] = [];
  @observable users_export?: IUser[] = [];
  @observable user_ship?: IUser[] = [];
  @observable receive_by_id?: string = undefined

  @observable warehouse?: IWarehouseAddress[] = []
  @observable sort?: string = '-' + StatusSortWarehouse.created_at // "+"/"-" +  StatusSortContact
  // @observable type: REASON_EXPORT_TYPE = REASON_EXPORT_TYPE.ALL;
  @observable reason_type?: string;
  @observable types: StatusFilterType[] = [
    {
      type: StatusSortWarehouse.created_at,
      start: moment().add('month', -3).startOf('month').format('DD-MM-YYYY'),
      end: moment().endOf('month').format('DD-MM-YYYY')
    },
    {
      type: StatusSortWarehouse.callback_at,
      start: moment().add('year', -2).format('DD-MM-YYYY'),
      end: moment().add('year', 2).format('DD-MM-YYYY'),
      typeTime: TYPE_DATE.ALL
    }
  ]
  constructor() {
    makeObservable(this)
  }
}

interface IProviderProps {
  children: React.ReactChild;
  types: REASON_EXPORT_TYPE[]
}

export const ExportWarehouseContext = React.createContext<ExportWarehouseContextType | null>(null)
export const ExportWarehouseProvider = observer(({ types, children }: IProviderProps) => {
  const { isRefreshing, filter: filterDate, } = useManagementExportWarehousesContext()
  const context = useBaseContextProvider<FilterExportWarehouseType, ExportWarehouseModel>(
    new FilterExportWarehouseType(),
    request
  )

  React.useEffect(() => {
    context.onRefresh()
  }, [])

  React.useEffect(() => {
    if (isRefreshing) {
      context.onRefresh()
    }
  }, [isRefreshing])

  React.useEffect(() => {
    context.onRefresh()
  }, [filterDate?.start, filterDate?.end])

  async function request(
    filter: FilterExportWarehouseType,
    index,
    pageSize
  ): Promise<{ count: number; list: ExportWarehouseModel[]; offset: number }> {
    const uc = new ExportWareHouseUsecase()
    const newFilter = JSON.parse(JSON.stringify(filter));
    // if (newFilter.types[1].typeTime !== TYPE_DATE.ALL) {
    //   newFilter[newFilter.types[1].type] = `${newFilter.types[1].start}${String(',')}${newFilter.types[1].end}`
    // } else {
    //   newFilter[newFilter.types[1].type] = undefined
    // }
    if (!types.includes(REASON_EXPORT_TYPE.ALL)) {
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

  return (
    <ExportWarehouseContext.Provider
      value={{
        ...context,
      }}
    >
      {children}
    </ExportWarehouseContext.Provider>
  )
})
