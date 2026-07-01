import { makeObservable, observable } from 'mobx';
import { observer } from 'mobx-react';
import moment from 'moment';
import * as React from 'react';
import { StatusSortWarehouse, TYPE_DATE } from '../../../based/assets';
import { IBaseContextType, useBaseContextProvider } from '../../../based/context';
import { PACKGE_STATUS, PackageModel } from '../../../models';
import { WarehousePackageListUseCase } from '../usecase/warehouse-package-list-usecase';


class StatusFilterType {
  @observable type!: StatusSortWarehouse
  @observable start?: string
  @observable end?: string
  @observable typeTime?: TYPE_DATE
  constructor() {
    makeObservable(this)
  }
}

export class PackagesWarehosueContextType extends IBaseContextType<PackageModel, FilterPackagesWarehosueType> {
}

export class FilterPackagesWarehosueType {
  @observable status: PACKGE_STATUS[] = [PACKGE_STATUS.STATUS_UNPACK, PACKGE_STATUS.STATUS_IN_PROGRESS, PACKGE_STATUS.STATUS_FINISHED, PACKGE_STATUS.STATUS_CANCELED, PACKGE_STATUS.STATUS_DRAFT]
  @observable sort?: string = '-' + StatusSortWarehouse.created_at // "+"/"-" +  StatusSortContact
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
}

export const PackagesWarehosueContext = React.createContext<PackagesWarehosueContextType | null>(null)
export const PackagesWarehosueProvider = observer(({ children }: IProviderProps) => {
  const context = useBaseContextProvider<FilterPackagesWarehosueType, PackageModel>(
    new FilterPackagesWarehosueType(),
    request
  )

  React.useEffect(() => {
    context.onRefresh()
  }, [])


  async function request(
    filter: FilterPackagesWarehosueType,
    index,
    pageSize
  ): Promise<{ count: number; list: PackageModel[]; offset: number }> {
    const uc = new WarehousePackageListUseCase()
    const newFilter = JSON.parse(JSON.stringify(filter));
    if (newFilter.types[1].typeTime !== TYPE_DATE.ALL) {
      newFilter[newFilter.types[1].type] = `${newFilter.types[1].start}${String(',')}${newFilter.types[1].end}`
    } else {
      newFilter[newFilter.types[1].type] = undefined
    }

    return await uc.fetchPackge(
      {
        ...newFilter,
        [newFilter.types[0].type]: `${newFilter?.types[0].start}${String(',')}${newFilter?.types[0].end}`
      },
      index,
      pageSize
    )
  }

  return (
    <PackagesWarehosueContext.Provider
      value={{
        ...context,
      }}
    >
      {children}
    </PackagesWarehosueContext.Provider>
  )
})
