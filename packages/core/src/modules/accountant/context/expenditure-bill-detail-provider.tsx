import { makeObservable, observable } from 'mobx';
import { observer } from 'mobx-react';
import React, { useContext, useEffect, useState } from 'react';
import { AccountingAPI, CategoryInBillDetail, CompanyAPI, ContactAPI, ContractAPI, CustomerAPI, IOrder, OrderAPI, PayMoneyDataModel, PaymentsAPI, SupportAllocation, UserAPI } from '../../../based/servers';
import { BENEFICIARY_TYPE, JSONDetail, PlanningExpenseBillActionType, REFFERENCE_EXPENDITURE_TYPE, ResponseUseCase, SpendingPlanModel } from '../../../models';
import { useCoreStores } from '../../../stores';

export type ExpenseBillDetailContextType = {
  data: DataExpenseBillDetailType;
  onClear: () => void;
  onSubmit: () => Promise<any>;
  onUpdateAllocation: () => Promise<ResponseUseCase<any>>;
  initDataToTransfer: (bill: any) => Promise<any>
  loading?: boolean
  setLoading?: (value: boolean) => void
}

export class DataExpenseBillDetailType {
  @observable actionType: PlanningExpenseBillActionType = PlanningExpenseBillActionType.EXPENSE;
  @observable billDetail?: PayMoneyDataModel = undefined;
  constructor() {
    makeObservable(this)
  }
}

export const ExpenseBillDetailContext = React.createContext<ExpenseBillDetailContextType>({
  data: new DataExpenseBillDetailType(),
  onSubmit: () => new Promise<any>(() => { }),
  onUpdateAllocation: () => new Promise<any>(() => { }),
  initDataToTransfer: (bill: any) => new Promise<any>(() => { }),
  onClear: () => { },
  loading: false,
  setLoading: (value: boolean) => { },
})

export function useExpenseBillDetailContext(): ExpenseBillDetailContextType {
  return useContext(ExpenseBillDetailContext)
}

interface IProps {
  children: React.ReactNode;
  actionType?: PlanningExpenseBillActionType;
  bill?: SpendingPlanModel;
}

export const ExpenseBillDetailProvider = observer(({ children, actionType, bill }: IProps) => {
  const zoomUsValue = useProviderBillDetailContext(actionType, bill)
  return <ExpenseBillDetailContext.Provider value={zoomUsValue}>{children}</ExpenseBillDetailContext.Provider>
})

function useProviderBillDetailContext(actionType, bill?: SpendingPlanModel): ExpenseBillDetailContextType {
  const [data, setData] = useState<DataExpenseBillDetailType>(new DataExpenseBillDetailType())
  const [loading, setLoading] = useState<boolean>(false)
  const { cacheStore } = useCoreStores()


  useEffect(() => {
    data.actionType = actionType;
    if (actionType == PlanningExpenseBillActionType.WITHDRAW) {
      initDataToTransfer(bill!)
    }
    if (actionType == PlanningExpenseBillActionType.UPDATE) {
      initDataUpdate(bill!)
    }

  }, [actionType, bill])


  // const initDataPrint = async (bill: SpendingPlanModel) => {
  //   setLoading(true)
  //   let newIocomplanBill = Object.assign(new PayMoneyDataModel(), bill) as any;
  //   data.billDetail = newIocomplanBill
  //   await getDetailMoneyAccount(bill.money_account_id)
  //   await getPaymentMemthod(bill.payment_method_id)
  //   if (bill.expense_type == REFFERENCE_EXPENDITURE_TYPE.ORDER) {
  //     await getDetailOrder(bill.order_id)
  //   }
  //   if (bill.expense_type == REFFERENCE_EXPENDITURE_TYPE.CONTRACT) {
  //     await getDetailContract(bill.contract_id)
  //   }
  //   setLoading(false)

  // }
  const initDataUpdate = async (bill: SpendingPlanModel) => {
    setLoading(true)
    let newIocomplanBill = Object.assign(new PayMoneyDataModel(), bill) as any;
    data.billDetail = newIocomplanBill
    if (bill.expense_type == REFFERENCE_EXPENDITURE_TYPE.ORDER) {
      await getDetailOrder(bill.order?.id)
    }
    if (bill.expense_type == REFFERENCE_EXPENDITURE_TYPE.CONTRACT) {
      await getDetailContract(bill.contract?.contract_id)
    }
    await mappingCategory(bill?.json_detail, bill?.expense_type)
    setLoading(false)
  }

  const initDataToTransfer = async (bill: SpendingPlanModel) => {
    try {
      setLoading(true)
      let newIocomplanBill = Object.assign(new PayMoneyDataModel(), bill) as any;
      data.billDetail = newIocomplanBill
      if (bill.receiver_type == BENEFICIARY_TYPE.BUSINESS) {
        await getDetailCompany(bill.receiver_id)
      }
      if (bill.receiver_type == BENEFICIARY_TYPE.CONTACT) {
        await getDetailContact(bill.receiver_id)
      }
      if (bill.receiver_type == BENEFICIARY_TYPE.CUSTOMER) {
        await getDetailCustomer(bill.receiver_id)
      }
      if (bill.receiver_type == BENEFICIARY_TYPE.USER) {
        await getDetailUser(bill.receiver_id)
      }
      setLoading(false)
    } catch (error) {
      console.error(error)
    }

  }

  const getPaymentMemthod = async (payment_method_id) => {
    try {
      if (!payment_method_id) {
        return
      }
      let res = cacheStore.listPaymentMethods.find(x => x.id == payment_method_id)
      data.billDetail!.payment_method = res
    } catch (e) {
      console.warn(e);
    }
  }

  const getDetailMoneyAccount = async (account_id) => {
    try {
      if (!account_id) {
        return
      }
      let resApi = await PaymentsAPI.detailAccount(account_id)
      if (resApi.Status) {
        data.billDetail!.money_account_select = resApi.Data.data
      }
    } catch (e) {
      console.warn(e);
    }
  }

  const mappingCategory = async (jsonDetail?: JSONDetail[], type?: REFFERENCE_EXPENDITURE_TYPE) => {
    if (jsonDetail && jsonDetail.length > 0) {
      if (type == REFFERENCE_EXPENDITURE_TYPE.ORDER || type == REFFERENCE_EXPENDITURE_TYPE.OTHER) {
        if (jsonDetail && jsonDetail.length > 0) {
          // data.billDetail!.order_id = jsonDetail[0].order_id,
          // data.billDetail!.contract_id = jsonDetail[0].contract_id,
          // data.billDetail!.real_bill_amount = jsonDetail[0].amount.toString()
          data.billDetail!.category = jsonDetail[0].category.map(el => {
            let newCategory = new CategoryInBillDetail()
            newCategory.name = el.content
            newCategory.amount = el.amount.toString()
            newCategory.id = el.income_expenses_category_id
            return newCategory
          })
        }
      }
      if (type == REFFERENCE_EXPENDITURE_TYPE.CONTRACT) {
        data.billDetail!.category = jsonDetail.map((el, index) => {
          let newCategory = new CategoryInBillDetail()
          newCategory.amount = el.amount.toString()
          if (data.billDetail?.contract?.order && data.billDetail?.contract?.order.length > 0) {
            newCategory.orderSelect = data.billDetail?.contract?.order?.find(x => x.id == el.order_id)
            newCategory.orderList = data.billDetail?.contract.order
          }
          else {
            newCategory.orderSelect = new IOrder()
          }
          if (el.category && el.category.length > 0) {
            newCategory.subCategory = el.category.map(el => {
              let newSubCategory = new SupportAllocation()
              newSubCategory.name = el.content
              newSubCategory.amount = el.amount.toString()
              newSubCategory.id = el.income_expenses_category_id
              return newSubCategory
            })

          }

          return newCategory
        })
      }
    }
  }


  const getDetailOrder = async (order_id) => {
    try {
      if (!order_id) {
        return
      }
      let resApi = await OrderAPI.detailOrders(order_id)
      if (resApi.Status) {
        data.billDetail!.order = resApi.Data.data
      }
    } catch (e) {
      console.warn(e);
    }
  }
  const getDetailContract = async (contract_id) => {
    try {
      if (!contract_id) {
        return
      }
      let resApi = await ContractAPI.getContractDetail(contract_id)
      if (resApi.Status) {
        data.billDetail!.order = resApi.Data.data.order
        data.billDetail!.contract = resApi.Data.data
      }
    } catch (e) {
      console.warn(e);
    }
  }
  const getDetailCompany = async (company_id) => {
    try {
      if (!company_id) {
        return
      }
      let resApi = await CompanyAPI.detailCompany(company_id)
      if (resApi.Status) {
        data.billDetail!.company = resApi.Data.data
      }
    } catch (e) {
      console.warn(e);
    }
  }
  const getDetailContact = async (contact_id) => {
    try {
      if (!contact_id) {
        return
      }
      let resApi = await ContactAPI.detailContact(contact_id)
      if (resApi.Status) {
        data.billDetail!.contact = resApi.Data.data
      }
    } catch (e) {
      console.warn(e);
    }
  }
  const getDetailCustomer = async (id) => {
    try {
      if (!id) {
        return
      }
      let resApi = await CustomerAPI.detailCustomer(id)
      if (resApi.Status) {
        data.billDetail!.customer = resApi.Data.data
      }
    } catch (e) {
      console.warn(e);
    }
  }
  const getDetailUser = async (id) => {
    try {
      if (!id) {
        return
      }
      let resApi = await UserAPI.getDetailUser(id)
      if (resApi.Status) {
        data.billDetail!.user = resApi.Data.data
      }
    } catch (e) {
      console.warn(e);
    }
  }


  const onUpdateAllocation = async (): Promise<ResponseUseCase<any>> => {
    let res: ResponseUseCase<any> = {
      status: false,
      data: undefined,
      message: "",
    }

    let params = {
      "allocation": [] as any
    }

    if (data.billDetail?.expense_type == REFFERENCE_EXPENDITURE_TYPE.ORDER || data.billDetail?.expense_type == REFFERENCE_EXPENDITURE_TYPE.OTHER) {
      let allocation = data.billDetail?.json_detail?.map(el => {
        return {
          "order_id": el.order_id,
          "amount": el.amount,
          "contract_id": el.contract_id,
          "category": data.billDetail?.category?.map(el => {
            return (
              {
                "content": el.name,
                "amount": el.amount,
                "income_expenses_category_id": el.id
              }
            )
          })
        }
      })
      params.allocation = allocation
    }
    if (data.billDetail?.expense_type == REFFERENCE_EXPENDITURE_TYPE.CONTRACT) {
      let allocation = data.billDetail?.category?.map(el => {
        return (
          {
            "order_id": el.orderSelect?.id,
            "amount": el.amount,
            "contract_id": data.billDetail?.contract?.id ? data.billDetail?.contract.id : null,
            "category": el.subCategory?.map((sub) => {
              return {
                "content": sub.name,
                "amount": sub.amount,
                "income_expenses_category_id": sub.id
              }
            })
          }
        )
      })
      params.allocation = allocation
    }

    let resApi = await AccountingAPI.updateMoneyAllocation(data.billDetail?.id, params)
    if (resApi.Status) {
      res.message = resApi.Message
      res.data = resApi.Data.data
      res.status = true
    }
    res.message = resApi.Message
    return res
  }


  const onClear = () => {
    setData(new DataExpenseBillDetailType());
  }

  const onSubmit = async (): Promise<any> => {
    try {

    } catch (e) {
      console.log(e);
    }
  }


  return {
    loading,
    setLoading,
    initDataToTransfer,
    onUpdateAllocation: onUpdateAllocation,
    data: data,
    onSubmit: onSubmit,
    onClear,
  }
}
