
import { makeObservable, observable } from 'mobx';
import { observer } from 'mobx-react';
import * as React from 'react';
import { StatusSortAdvanceOrderMoney, TYPE_DATE } from '../../../based/assets';
import { IBaseContextType, IContextFilter, useBaseContextProvider } from '../../../based/context';
import { UserAPI } from '../../../based/servers';
import { ADVANCE_REFUND_MONEY_STATUS, AdvanceRefundMoneyModel } from '../../../models';
import { AdvanceMoneyUseCase } from '../usecase';

class StatusFilterType {
  @observable type!: StatusSortAdvanceOrderMoney;
  @observable start?: string;
  @observable end?: string;
  @observable typeTime?: TYPE_DATE;
  constructor() {
    makeObservable(this);
  }
}

export class ApproveAdvancedOrderFilterType extends IContextFilter {
  @observable sort: string = '-' + StatusSortAdvanceOrderMoney.return_advances_due_date;
  // @observable types: StatusFilterType[] = [
  //   {
  //     type: StatusSortAdvanceOrderMoney.return_advances_due_date,
  //     start: moment().add('month', -3).startOf('month').format('DD-MM-YYYY'),
  //     end: moment().endOf('month').format('DD-MM-YYYY')
  //   },
  // ]
  @observable status: ADVANCE_REFUND_MONEY_STATUS[] = [ADVANCE_REFUND_MONEY_STATUS.STATUS_APPROVAL, ADVANCE_REFUND_MONEY_STATUS.STATUS_APPROVAL_APPROVED, ADVANCE_REFUND_MONEY_STATUS.STATUS_APPROVAL_REJECTED]
  constructor() {
    super();
    makeObservable(this);
  }
};

export class ApproveAdvancedOrderContextType extends IBaseContextType<AdvanceRefundMoneyModel, ApproveAdvancedOrderFilterType> {

};

export const ApproveAdvancedOrderContext = React.createContext<ApproveAdvancedOrderContextType | null>(null);

export function useApproveAdvancedOrderContext(): ApproveAdvancedOrderContextType {
  return React.useContext(ApproveAdvancedOrderContext) as ApproveAdvancedOrderContextType
}


interface IProviderProps {
  children: React.ReactNode,
}

const ApproveAdvancedOrderProvider = observer(({ children }: IProviderProps) => {
  const context = useBaseContextProvider<ApproveAdvancedOrderFilterType, AdvanceRefundMoneyModel>(new ApproveAdvancedOrderFilterType(), request);

  React.useEffect(() => {
    context.onRefresh()
  }, [])

  React.useEffect(() => {
    mappingData(context.data)
  }, [context.data])

  const mappingData = async (data: AdvanceRefundMoneyModel[]) => {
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


  async function request(filter: ApproveAdvancedOrderFilterType, index: number, pageSize: number): Promise<{ count: number, list: AdvanceRefundMoneyModel[], offset: number }> {
    // filter[filter.types[0].type] = `${filter.types[0].start}${String(',')}${filter.types[0].end}`
    const uc = new AdvanceMoneyUseCase()
    return await uc.fetchInternal({
      ...filter,
    }, index, pageSize);
  }

  return <ApproveAdvancedOrderContext.Provider value={{
    ...context,
    data: context.data,
  }}>
    {children}
  </ApproveAdvancedOrderContext.Provider >
})
export { ApproveAdvancedOrderProvider };

