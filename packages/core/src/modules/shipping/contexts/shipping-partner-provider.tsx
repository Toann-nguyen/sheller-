import { makeObservable, observable } from 'mobx';
import { observer } from 'mobx-react';
import moment from 'moment';
import * as React from 'react';
import { StatusSortShippingPartner, TYPE_DATE } from '../../../based/assets/static-data';
import { IBaseContextType, IContextFilter, useBaseContextProvider } from '../../../based/context';
import { ShippingPartnerModel } from '../../../models';
import { ShippingPartnerUseCase } from '../usecase';


export class ShippingPartnerContextType extends IBaseContextType<ShippingPartnerModel, FilterShippingPartnerType> {
  setDataUpdate?: (item: any) => void;
}
class StatusFilterType {
  @observable type!: StatusSortShippingPartner
  @observable start?: string
  @observable end?: string
  @observable typeTime?: TYPE_DATE
  constructor() {
    makeObservable(this)
  }
}
export class FilterShippingPartnerType extends IContextFilter {
  @observable is_integrated?: string = "1"
  @observable sort?: string = '-' + StatusSortShippingPartner.created_at // "+"/"-" +  StatusSortContact
  @observable types: StatusFilterType[] = [
    {
      type: StatusSortShippingPartner.created_at,
      start: moment().add('month', -3).startOf('month').format('DD-MM-YYYY'),
      end: moment().endOf('month').format('DD-MM-YYYY'),
    },
    {
      type: StatusSortShippingPartner.callback_at,
      start: moment().add('year', -2).format('DD-MM-YYYY'),
      end: moment().add('year', 2).format('DD-MM-YYYY'),
      typeTime: TYPE_DATE.ALL
    }
  ]
  constructor() {
    super()
    makeObservable(this)
  }
}

interface IProviderProps {
  children: React.ReactChild
}

export const ShippingPartnerContext = React.createContext<ShippingPartnerContextType | null>(null)
const ShippingPartnerProvider = observer(({ children }: IProviderProps) => {
  const context = useBaseContextProvider<FilterShippingPartnerType, ShippingPartnerModel>(
    new FilterShippingPartnerType(),
    request,
    deleteRequest
  )

  const [itemUpdate, setItemUpdate] = React.useState<ShippingPartnerModel>()
  React.useEffect(() => {
    context.onRefresh()
  }, [])

  async function request(
    filter: FilterShippingPartnerType,
    index,
    pageSize
  ): Promise<{ count: number; list: ShippingPartnerModel[]; offset: number }> {
    const uc = new ShippingPartnerUseCase()
    if (filter.types[1].typeTime !== TYPE_DATE.ALL) {
      filter[filter.types[1].type] = `${filter.types[1].start}${String(',')}${filter.types[1].end}`
    } else {
      filter[filter.types[1].type] = undefined
    }

    return await uc.fetchInternal(
      {
        ...filter,
        [filter.types[0].type]: `${filter.types[0].start}${String(',')}${filter.types[0].end}`
      },
      index,
      pageSize
    )
  }

  async function deleteRequest(
    dataSelect: ShippingPartnerModel[]
  ): Promise<{ count: number; list: ShippingPartnerModel[]; offset: number }> {
    const uc = new ShippingPartnerUseCase()
    let id_delete: (number | string | undefined)[] = []
    dataSelect.forEach((x) => {
      id_delete = [...id_delete, x.id]
    })
    return await uc.deleteInternal(id_delete)
  }

  return <ShippingPartnerContext.Provider value={{
    ...context,
    itemUpdate,
    setItemUpdate,
  }}
  >
    {children}
  </ShippingPartnerContext.Provider>
});
export { ShippingPartnerProvider };

