import { makeObservable, observable } from 'mobx';
import { observer } from 'mobx-react';
import moment from 'moment';
import * as React from 'react';
import { StatusSortWarehouse, TYPE_DATE } from '../../../based/assets';
import { IBaseContextType, useBaseContextProvider } from '../../../based/context';
import { ExportWarehouseModel, INVENTORY_EXPORT_STATUS, IUser, REASON_EXPORT_TYPE, ShippingPartnerModel } from '../../../models';
import { useManagementExportWarehousesContext } from '../../warehouse/contexts/management-export-state-context';
import { ExportWareHouseUsecase } from '../../warehouse/usecase/export-warehouse-case';

class StatusFilterType {
  @observable type!: StatusSortWarehouse
  @observable start?: string
  @observable end?: string
  @observable typeTime?: TYPE_DATE
  constructor() {
    makeObservable(this)
  }
}

export class HandOverToShipContextType extends IBaseContextType<ExportWarehouseModel, FilterHandOverToShipType> {
}

export class FilterHandOverToShipType {
  @observable status: string = ''
  @observable export_by_id?: string = undefined
  @observable created_by_id?: string = undefined
  @observable users_export?: IUser[] = []
  @observable users_created?: IUser[] = [];
  @observable shipping_partner?: ShippingPartnerModel[] = []
  @observable ship_by_vendor_id?: string = undefined
  @observable sort?: string = '-' + StatusSortWarehouse.created_at // "+"/"-" +  StatusSortContact
  @observable reason_type?: REASON_EXPORT_TYPE[] = [REASON_EXPORT_TYPE.REASON_TYPE_SHIP_VENDOR];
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
  status: INVENTORY_EXPORT_STATUS
}

export const HandOverToShipContext = React.createContext<HandOverToShipContextType | null>(null)
export const HandOverToShipProvider = observer(({ status, children }: IProviderProps) => {
  const { isRefreshing, filter: filterDate, } = useManagementExportWarehousesContext()
  const context = useBaseContextProvider<FilterHandOverToShipType, ExportWarehouseModel>(
    new FilterHandOverToShipType(),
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
    filter: FilterHandOverToShipType,
    index,
    pageSize
  ): Promise<{ count: number; list: ExportWarehouseModel[]; offset: number }> {
    const uc = new ExportWareHouseUsecase()
    const newFilter = JSON.parse(JSON.stringify(filter));
    if (newFilter.types[1].typeTime !== TYPE_DATE.ALL) {
      newFilter[newFilter.types[1].type] = `${newFilter.types[1].start}${String(',')}${newFilter.types[1].end}`
    } else {
      newFilter[newFilter.types[1].type] = undefined
    }
    if (status == 0) {
      newFilter.status = ""
    } else {
      newFilter.status = status
      if (newFilter.status == INVENTORY_EXPORT_STATUS.STATUS_DRAFT) {
        newFilter.reason_type = null
      }
    }

    return await uc.fetchInternal(
      {
        ...newFilter,
        [newFilter.types[0].type]: `${filterDate?.start}${String(",")}${filterDate?.end}`,
      },
      index,
      pageSize
    )
  }

  return (
    <HandOverToShipContext.Provider
      value={{
        ...context,
      }}
    >
      {children}
    </HandOverToShipContext.Provider>
  )
})
