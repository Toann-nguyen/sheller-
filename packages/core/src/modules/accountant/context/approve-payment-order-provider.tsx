
import { makeObservable, observable } from 'mobx';
import { observer } from 'mobx-react';
import * as React from 'react';
import { StatusSortBill, StatusSortPaymentOrder, TYPE_DATE } from '../../../based/assets';
import { IBaseContextType, IContextFilter, useBaseContextProvider } from '../../../based/context';
import { UserAPI } from '../../../based/servers';
import { PAYMENT_ORDER_APPROVE_STATUS, PaymentOrderModel } from '../../../models';
import { PaymentOrderUseCase } from '../usecase';

class StatusFilterType {
  @observable type!: StatusSortPaymentOrder;
  @observable start?: string;
  @observable end?: string;
  @observable typeTime?: TYPE_DATE;
  constructor() {
    makeObservable(this);
  }
}

export class ApprovePaymentOrderFilterType extends IContextFilter {
  @observable sort: string = '-' + StatusSortBill.created_at;
  // @observable types: StatusFilterType[] = [
  //   {
  //     type: StatusSortPaymentOrder.created_at,
  //     start: moment().add('month', -3).startOf('month').format('DD-MM-YYYY'),
  //     end: moment().endOf('month').format('DD-MM-YYYY')
  //   },
  // ]
  @observable status: PAYMENT_ORDER_APPROVE_STATUS[] = [PAYMENT_ORDER_APPROVE_STATUS.APPROVED, PAYMENT_ORDER_APPROVE_STATUS.REJECT, PAYMENT_ORDER_APPROVE_STATUS.WATTING_APPROVE]
  constructor() {
    super();
    makeObservable(this);
  }
};

export class ApprovePaymentOrderContextType extends IBaseContextType<PaymentOrderModel, ApprovePaymentOrderFilterType> {

};

export const ApprovePaymentOrderContext = React.createContext<ApprovePaymentOrderContextType | null>(null);

export function useApprovePaymentOrderContext(): ApprovePaymentOrderContextType {
  return React.useContext(ApprovePaymentOrderContext) as ApprovePaymentOrderContextType
}


interface IProviderProps {
  children: React.ReactNode,
}

const ApprovePaymentOrderProvider = observer(({ children }: IProviderProps) => {
  const context = useBaseContextProvider<ApprovePaymentOrderFilterType, PaymentOrderModel>(new ApprovePaymentOrderFilterType(), request);

  React.useEffect(() => {
    context.onRefresh()
  }, [])

  React.useEffect(() => {
    mappingData(context.data)
  }, [context.data])

  const mappingData = async (data: PaymentOrderModel[]) => {
    let listUsserIds: any = []
    data.forEach(el => {
      el.approvals?.forEach(approval => {
        listUsserIds.push(approval.id)
      })
    })

    let res = await UserAPI.getUser({ id: listUsserIds.join(',') })
    if (res.Status) {
      data.map(el => {
        el.approvals?.map(approval => {
          let user = res.Data.data.find((user: any) => user.id == approval.id)
          if (user) {
            approval.email = user.email
            approval.roles = user.roles
          }
        })
      })
    }
    return data
  }


  async function request(filter: ApprovePaymentOrderFilterType, index: number, pageSize: number): Promise<{ count: number, list: PaymentOrderModel[], offset: number }> {
    // filter[filter.types[0].type] = `${filter.types[0].start}${String(',')}${filter.types[0].end}`
    const uc = new PaymentOrderUseCase();
    return await uc.fetchInternal({
      ...filter,
    }, index, pageSize);
  }

  return <ApprovePaymentOrderContext.Provider value={{
    ...context,
    data: context.data,
  }}>
    {children}
  </ApprovePaymentOrderContext.Provider >
})
export { ApprovePaymentOrderProvider };

