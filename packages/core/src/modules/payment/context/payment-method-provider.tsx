import { makeObservable, observable } from 'mobx';
import { observer } from 'mobx-react';
import * as React from 'react';
import { StatusSortPaymentMethod, TYPE_DATE } from '../../../based/assets/static-data';
import { IBaseContextType, useBaseContextProvider } from '../../../based/context';
import { PaymentsAPI } from '../../../based/servers/api/payments.api';
import { PaymentMethodModel, STATUS_PAYMENT_METHOD } from '../../../models/payment-method-model';
import { PaymentMethodUseCase } from '../usecase';


export class PaymentMethodContextType extends IBaseContextType<PaymentMethodModel, FilterPaymentMethodType> {
  setDataUpdate?: (item: PaymentMethodModel) => void;
  onUpdateActive!: (id, value) => Promise<any>;
}
class StatusFilterType {
  @observable type!: StatusSortPaymentMethod
  @observable start?: string
  @observable end?: string
  @observable typeTime?: TYPE_DATE
  constructor() {
    makeObservable(this)
  }
}
export class FilterPaymentMethodType {
  @observable is_active?: STATUS_PAYMENT_METHOD = STATUS_PAYMENT_METHOD.ACTIVE
  @observable sort?: string = '-' + StatusSortPaymentMethod.created_at // "+"/"-" +  StatusSortContact
 
  constructor() {
    makeObservable(this)
  }
}

interface IProviderProps {
  children: React.ReactChild
}

export const PaymentMethodContext = React.createContext<PaymentMethodContextType | null>(null)
const PaymentMethodProvider = observer(({ children }: IProviderProps) => {
  const context = useBaseContextProvider<FilterPaymentMethodType, PaymentMethodModel>(
    new FilterPaymentMethodType(),
    request,
    deleteRequest
  )

  const [itemUpdate, setItemUpdate] = React.useState<PaymentMethodModel>()
  React.useEffect(() => {
    context.onRefresh()
  }, [])

  async function request(
    filter: FilterPaymentMethodType,
    index,
    pageSize
  ): Promise<{ count: number; list: PaymentMethodModel[]; offset: number }> {
    const uc = new PaymentMethodUseCase()

    return await uc.fetchInternal(
      {
        ...filter,
      },
      index,
      pageSize
    )
  }

  async function deleteRequest(
    dataSelect: PaymentMethodModel[]
  ): Promise<{ count: number; list: PaymentMethodModel[]; offset: number }> {
    const uc = new PaymentMethodUseCase()
    let id_delete: (number | string | undefined)[] = []
    dataSelect.forEach((x) => {
      id_delete = [...id_delete, x.id]
    })
    return await uc.deleteInternal(id_delete)
  }
  const onUpdateActive = async (id, value): Promise<any> => {
    let res = {
      status: false,
      data: undefined,
      message: "",
    }

    let param = {
      is_active: value
    }

    let resApi = await PaymentsAPI.updatePaymentMethod(id, param)
    if (resApi.Status) {
      res.status = true;
      res.message = resApi.Message;
      return res;
    }
    res.message = resApi.Message;
    return res;
  }

  return <PaymentMethodContext.Provider value={{
    ...context,
    itemUpdate,
    setItemUpdate,
    onUpdateActive
  }}
  >
    {children}
  </PaymentMethodContext.Provider>
});
export { PaymentMethodProvider };

