import { makeObservable, observable } from 'mobx';
import { observer } from 'mobx-react';
import moment from 'moment';
import * as React from 'react';
import { StatusSortWarehouse, TYPE_DATE } from '../../../based/assets';
import { IBaseContextType, IContextFilter, useBaseContextProvider } from '../../../based/context';
import { CodAndFeeModel, FEE_CHECK_BILL_STATUS, IUser, REASON_IMPORT_TYPE, ShippingPartnerModel, TransportForControllDetailModel } from '../../../models';
import { CodAndFeeForControllUseCase } from '../usecase/cod-and-fee-forcontroll-usecase';
import { useManagementCodAndFeesContext } from './management-fee-and-cod';
class StatusFilterType {
  @observable type!: StatusSortWarehouse
  @observable start?: string
  @observable end?: string
  @observable typeTime?: TYPE_DATE
  constructor() {
    makeObservable(this)
  }
}
type ViewModeType = "list" | "bill_of_lading"

export class CodAndFeeReconciliationContextType extends IBaseContextType<CodAndFeeModel, FilterCodAndFeeReconciliationType> {
  @observable isSwitchMode: ViewModeType = "list"
  @observable dataBillOfLading: TransportForControllDetailModel[] = []
  onChangeViewMode!: (value: ViewModeType) => void
}

export class FilterCodAndFeeReconciliationType extends IContextFilter {
  @observable status: string = ''
  @observable shipping_partner?: ShippingPartnerModel[] = []
  @observable users_created?: IUser[] = []
  @observable controller?: IUser[] = []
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
    super()
    makeObservable(this)
  }
}

interface IProviderProps {
  children: React.ReactChild;
  status: FEE_CHECK_BILL_STATUS
}

export const CodAndFeeReconciliationContext = React.createContext<CodAndFeeReconciliationContextType | null>(null)
export const CodAndFeeReconciliationProvider = observer(({ status, children }: IProviderProps) => {
  const { isRefreshing, filter: filterDate, } = useManagementCodAndFeesContext()
  const [isSwitchMode, setViewMode] = React.useState<ViewModeType>("list")
  const context = useBaseContextProvider<FilterCodAndFeeReconciliationType, CodAndFeeModel>(
    new FilterCodAndFeeReconciliationType(),
    request
  )
  const onChangeViewMode = (value: ViewModeType) => {
    setViewMode(value)
  }
  const dataBillOfLading = React.useMemo(() => {
    let data: TransportForControllDetailModel[] = [];
    context.data.forEach((item) => {
      item.transportforcontrol_details?.forEach(paper => {
        let newBill = { ...paper, controlling_bill_code: item.code }
        data.push(newBill)
      })
    })
    return data;
  }, [context.data])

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
    filter: FilterCodAndFeeReconciliationType,
    index,
    pageSize
  ): Promise<{ count: number; list: CodAndFeeModel[]; offset: number }> {
    const uc = new CodAndFeeForControllUseCase()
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
    <CodAndFeeReconciliationContext.Provider
      value={{
        ...context,
        dataBillOfLading,
        isSwitchMode,
        onChangeViewMode
      }}
    >
      {children}
    </CodAndFeeReconciliationContext.Provider>
  )
})
