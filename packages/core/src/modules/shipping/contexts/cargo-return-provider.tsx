import { makeObservable, observable } from 'mobx';
import { observer } from 'mobx-react';
import moment from 'moment';
import * as React from 'react';
import { StatusSortWarehouse, TYPE_DATE } from '../../../based/assets';
import { IBaseContextType, useBaseContextProvider } from '../../../based/context';
import { INVENTORY_IMPORT_STATUS, IUser, ImportWarehouseModel, REASON_IMPORT_TYPE, RETURN_OBJ_TYPE, ShippingPartnerModel } from '../../../models';
import { Warehouse2UseCase, useManagementImportWarehousesContext } from '../../warehouse';

class StatusFilterType {
  @observable type!: StatusSortWarehouse
  @observable start?: string
  @observable end?: string
  @observable typeTime?: TYPE_DATE
  constructor() {
    makeObservable(this)
  }
}

export class CargoReturnContextType extends IBaseContextType<ImportWarehouseModel, FilterCargoReturnType> {
}

export class FilterCargoReturnType {
  @observable status: string = ''
  @observable shipping_partner?: ShippingPartnerModel[] = []
  @observable return_by_shipping_vendor_id?: string = undefined
  @observable users?: IUser[] = [];
  @observable users_created?: IUser[] = [];
  @observable deliver_man_id?: string;
  @observable returning_obj_type?: RETURN_OBJ_TYPE = RETURN_OBJ_TYPE.RETURN_OBJ_TYPE_SHIPPING_VENDOR
  @observable created_by_id?: string;
  @observable sort?: string = '-' + StatusSortWarehouse.created_at // "+"/"-" +  StatusSortContact
  @observable reason_type?: REASON_IMPORT_TYPE[] = [REASON_IMPORT_TYPE.REASON_TYPE_RETURN_PRODUCT];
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
  status: INVENTORY_IMPORT_STATUS
}

export const CargoReturnContext = React.createContext<CargoReturnContextType | null>(null)
export const CargoReturnProvider = observer(({ status, children }: IProviderProps) => {
  const { isRefreshing, filter: filterDate, } = useManagementImportWarehousesContext()
  const context = useBaseContextProvider<FilterCargoReturnType, ImportWarehouseModel>(
    new FilterCargoReturnType(),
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
    filter: FilterCargoReturnType,
    index,
    pageSize
  ): Promise<{ count: number; list: ImportWarehouseModel[]; offset: number }> {
    const uc = new Warehouse2UseCase()
    const newFilter = JSON.parse(JSON.stringify(filter));
    if (newFilter.types[1].typeTime !== TYPE_DATE.ALL) {
      newFilter[newFilter.types[1].type] = `${newFilter.types[1].start}${String(',')}${newFilter.types[1].end}`
    } else {
      newFilter[newFilter.types[1].type] = undefined
    }
    if (status == 0) {
      newFilter.status = null
    } else {
      newFilter.status = status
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
    <CargoReturnContext.Provider
      value={{
        ...context,
      }}
    >
      {children}
    </CargoReturnContext.Provider>
  )
})
