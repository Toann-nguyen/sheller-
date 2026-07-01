import { makeObservable, observable } from 'mobx';
import { observer } from 'mobx-react';
import moment from 'moment';
import * as React from 'react';
import { StatusSortShipping, TYPE_DATE } from '../../../based/assets/static-data';
import { IBaseContextType, IContextFilter, useBaseContextProvider } from '../../../based/context';
import { SetupShippingFeeModal } from '../../../models';
import { SetUpShippingFeeUsecase } from '../usecase';


export class SetupShippingFeeContextType extends IBaseContextType<SetupShippingFeeModal, FilterSetupShippingFeeType> {
  setDataUpdate?: (item: any) => void;
}
class StatusFilterType {
  @observable type!: StatusSortShipping
  @observable start?: string
  @observable end?: string
  @observable typeTime?: TYPE_DATE
  constructor() {
    makeObservable(this)
  }
}
export class FilterSetupShippingFeeType extends IContextFilter {
  @observable nation_ids: number[] = []
  @observable sort?: string = '-' + StatusSortShipping.created_at // "+"/"-" +  StatusSortContact
  @observable types: StatusFilterType[] = [
    {
      type: StatusSortShipping.created_at,
      start: moment().add('month', -3).startOf('month').format('DD-MM-YYYY'),
      end: moment().endOf('month').format('DD-MM-YYYY'),
    },
    {
      type: StatusSortShipping.callback_at,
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

export const SetupShippingFeeContext = React.createContext<SetupShippingFeeContextType | null>(null)
export const SetupShippingFeeProvider = observer(({ children }: IProviderProps) => {
  const context = useBaseContextProvider<FilterSetupShippingFeeType, SetupShippingFeeModal>(
    new FilterSetupShippingFeeType(),
    request,
  )

  React.useEffect(() => {
    context.onRefresh()
  }, [])

  async function request(
    filter: FilterSetupShippingFeeType,
    index,
    pageSize
  ): Promise<{ count: number; list: SetupShippingFeeModal[]; offset: number }> {
    const uc = new SetUpShippingFeeUsecase()
    return await uc.fetchInternal(
      {
        ...filter,
        [filter.types[0].type]: `${filter.types[0].start}${String(',')}${filter.types[0].end}`
      },
      index,
      pageSize
    )
  }

  return <SetupShippingFeeContext.Provider value={{
    ...context,
  }}
  >
    {children}
  </SetupShippingFeeContext.Provider>
});

