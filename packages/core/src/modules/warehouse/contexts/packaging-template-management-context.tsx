import { makeObservable, observable } from 'mobx'
import { observer } from 'mobx-react'
import moment from 'moment'
import * as React from 'react'
import { StatusSortWarehouse, TYPE_DATE } from '../../../based/assets'
import { IBaseContextType, useBaseContextProvider } from '../../../based/context'
import { WarehouseAPI } from '../../../based/servers'
import { WarehousePackageTemplateModel } from '../../../models'
import { WarehousePackageListUseCase } from '../usecase/warehouse-package-list-usecase'

export class PackagingTemplateManagementContextType extends IBaseContextType<WarehousePackageTemplateModel, FilterPackagingManagementType> {
  onUpdateActive!: (id, item) => Promise<any>;
}

export class StatusFilterPackageType {
  @observable type!: StatusSortWarehouse;
  @observable start?: string;
  @observable end?: string;
  @observable typeTime?: TYPE_DATE;

  constructor() {
    makeObservable(this);
  }
}
export class FilterPackagingManagementType {
  // @observable warehouse?: IWarehouseAddress[] = [];
  // @observable warehouse_id?: string;
  @observable active?: number = 1;
  @observable sort?: string = '-' + StatusSortWarehouse.created_at;
  @observable types: StatusFilterPackageType[] = [{
    type: StatusSortWarehouse.created_at,
    start: moment().add('month', -3).startOf('month').format('DD-MM-YYYY'),
    end: moment().add('month').format('DD-MM-YYYY'),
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
  children: React.ReactChild
}

export const PackagingTemplateManagementContext = React.createContext<PackagingTemplateManagementContextType | null>(null)
const PackagingTemplateManagementProvider = observer(({ children }: IProviderProps) => {
  const context = useBaseContextProvider<FilterPackagingManagementType, WarehousePackageTemplateModel>(
    new FilterPackagingManagementType(),
    request
  )
  React.useEffect(() => {
    context.onRefresh()
  }, [])

  async function request(
    filter: FilterPackagingManagementType,
    index,
    pageSize
  ): Promise<{ count: number; list: WarehousePackageTemplateModel[]; offset: number }> {
    const uc = new WarehousePackageListUseCase()
    if (filter.types[1].typeTime !== TYPE_DATE.ALL) {
      filter[filter.types[1].type] = `${filter.types[1].start}${String(",")}${filter.types[1].end}`
    }
    else {
      filter[filter.types[1].type] = undefined;
    }
    return await uc.fetchInternal(
      {
        ...filter,
        // [filter.types[0].type]: `${filter.types[0].start}${String(",")}${filter.types[0].end}`,
      },
      index,
      pageSize
    )
  }

  const onUpdateActive = async (id, item): Promise<any> => {
    let res = {
      status: false,
      data: undefined,
      message: "",
    }

    let param = {
      is_active: item.is_active,
      material_id: item.material.id,
      specification_id: item.specification.id,
      ...item,
    }

    let resApi = await WarehouseAPI.updateTemplateWarehousePackage(id, param)
    if (resApi.Status) {
      res.status = true;
      res.message = resApi.Message;
      return res;
    }
    res.message = resApi.Message;
    return res;
  }

  return <PackagingTemplateManagementContext.Provider value={{ ...context, onUpdateActive }}>{children}</PackagingTemplateManagementContext.Provider>
})
export { PackagingTemplateManagementProvider }

