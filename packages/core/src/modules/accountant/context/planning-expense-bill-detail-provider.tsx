import { makeObservable, observable } from 'mobx';
import { observer } from 'mobx-react';
import moment from 'moment';
import React, { useCallback, useContext, useEffect, useState } from 'react';
import { AccountingAPI, ContactAPI, ContractAPI, CustomerAPI, OrderAPI, PayMoneyDataModel, SystemAPI, UserAPI } from '../../../based/servers';
import { AddressModel, BENEFICIARY_TYPE, ExpenditureType, PlanningExpenseBillActionType, REFFERENCE_EXPENDITURE_TYPE, ResponseUseCase, SpendingPlanModel } from '../../../models';
import { useCoreStores } from '../../../stores';

export type PlanningExpenseBillDetailContextType = {
  data: DataPlanningExpenseBillDetailType;
  onClear: () => void;
  onRefresh: () => void;
  onSubmit: () => Promise<any>;
  onExxpenseForPlanning: () => Promise<ResponseUseCase<any>>;
  loading?: boolean
  setLoading?: (value: boolean) => void
}

export class DataPlanningExpenseBillDetailType {
  @observable actionType: PlanningExpenseBillActionType = PlanningExpenseBillActionType.EXPENSE;
  @observable billDetail?: PayMoneyDataModel = undefined;
  constructor() {
    makeObservable(this)
  }
}

export const PlanningExpenseBillDetailContext = React.createContext<PlanningExpenseBillDetailContextType>({
  data: new DataPlanningExpenseBillDetailType(),
  onSubmit: () => new Promise<any>(() => { }),
  onExxpenseForPlanning: () => new Promise<any>(() => { }),
  onClear: () => { },
  onRefresh: () => { },
  loading: false,
  setLoading: (value: boolean) => { },
})

export function usePlanningExpenseBillDetailContext(): PlanningExpenseBillDetailContextType {
  return useContext(PlanningExpenseBillDetailContext)
}

interface IProps {
  children: React.ReactNode;
  actionType?: PlanningExpenseBillActionType;
  bill?: SpendingPlanModel;
}

export const PlanningExpenseBillDetailProvider = observer(({ children, actionType, bill }: IProps) => {
  const zoomUsValue = useProviderBillDetailContext(actionType, bill)
  return <PlanningExpenseBillDetailContext.Provider value={zoomUsValue}>{children}</PlanningExpenseBillDetailContext.Provider>
})

function useProviderBillDetailContext(actionType, bill?: SpendingPlanModel): PlanningExpenseBillDetailContextType {
  const [data, setData] = useState<DataPlanningExpenseBillDetailType>(new DataPlanningExpenseBillDetailType())
  const [loading, setLoading] = useState<boolean>(false)
  const { sessionStore } = useCoreStores()

  useEffect(() => {
    data.actionType = actionType;
    if (actionType == PlanningExpenseBillActionType.EXPENSE) {
      initExpenses(bill)
    }

  }, [actionType, bill])

  const onRefresh = useCallback(() => {
    data.actionType = actionType;
    if (actionType == PlanningExpenseBillActionType.EXPENSE) {
      initExpenses(bill)
    }

  }, [actionType, bill])


  const initExpenses = async (bill) => {
    try {
      setLoading(true)
      let newIocomplanBill = Object.assign(new PayMoneyDataModel(), bill) as any;
      data.billDetail = newIocomplanBill
      data.billDetail!.payment_date = bill.expected_date
      data.billDetail!.real_bill_amount = bill?.expected_amount ? bill?.expected_amount?.toString() : ""
      data.billDetail!.spender.id = bill?.receiver_information?.user_id ? bill?.receiver_information?.user_id : sessionStore.profile?.id
      data.billDetail!.spender.fullname = bill?.receiver_information?.user_name ? bill?.receiver_information?.user_name : sessionStore.profile?.fullname
      data.billDetail!.receiverInformation!.receiver_name = bill.receiver_name || ""
      data.billDetail!.receiverInformation!.reason_for_payment = bill.descriptions || ""

      if (data.billDetail?.receiver_id && data.billDetail?.receiver_type == BENEFICIARY_TYPE.CONTACT) {
        ContactAPI.listAddress(data.billDetail?.receiver_id).then((res) => {
          if (res.Status) {
            data.billDetail!.receiverInformation.address = new AddressModel()
            if (res.Data.data && res.Data.data.length > 0) {
              let defaultAddress = res.Data.data.find(el => Boolean(el.is_default) == true)
              data.billDetail!.receiverInformation.address = defaultAddress
            }
          }
        })
      }

      if (data.billDetail?.receiver_id && data.billDetail?.receiver_type == BENEFICIARY_TYPE.CUSTOMER) {
        CustomerAPI.listAddress(data.billDetail?.receiver_id).then((res) => {
          if (res.Status) {
            data.billDetail!.receiverInformation.address = new AddressModel()
            if (res.Data.data && res.Data.data.length > 0) {
              let defaultAddress = res.Data.data.find(el => Boolean(el.is_default) == true)
              data.billDetail!.receiverInformation.address = defaultAddress
            }
          }
        })
      }
      if (data.billDetail?.receiver_id && data.billDetail?.receiver_type == BENEFICIARY_TYPE.BUSINESS) {
        SystemAPI.detailCompany(data.billDetail?.receiver_id).then((res) => {
          if (res.Status) {
            data.billDetail!.receiverInformation.company = res.Data.data
            data.billDetail!.receiverInformation.address.address = res.Data.data.address
            data.billDetail!.receiverInformation.address.province = res.Data.data.province
            data.billDetail!.receiverInformation.address.province_gso_id = res.Data.data.province_gso_id
            data.billDetail!.receiverInformation.address.district = res.Data.data.district
            data.billDetail!.receiverInformation.address.district_gso_id = res.Data.data.district_gso_id
            data.billDetail!.receiverInformation.address.ward = res.Data.data.ward
            data.billDetail!.receiverInformation.address.ward_gso_id = res.Data.data.ward_gso_id
          }
        })
      }

      if (data.billDetail?.receiver_id && data.billDetail?.receiver_type == BENEFICIARY_TYPE.USER) {
        UserAPI.getDetailUser(data.billDetail?.receiver_id).then((res) => {
          if (res.Status) {
            data.billDetail!.receiverInformation.user = res.Data.data
            data.billDetail!.receiverInformation.address.address = res.Data.data.address
          }
        })
      }
      if (data.billDetail?.expense_type == REFFERENCE_EXPENDITURE_TYPE.ORDER) {
        let order_id = Array.isArray(data.billDetail?.json_detail) ? data.billDetail?.json_detail[0]?.order_id : data.billDetail?.json_detail?.order_id
        await getDetailOrder(order_id)
      }
      if (data.billDetail?.expense_type == REFFERENCE_EXPENDITURE_TYPE.CONTRACT) {
        let contract_id = Array.isArray(data.billDetail?.json_detail) ? data.billDetail?.json_detail[0]?.contract_id : data.billDetail?.json_detail?.contract_id
        await getDetailContract(contract_id)
      }
      if (data.billDetail?.expense_type == REFFERENCE_EXPENDITURE_TYPE.OTHER) {
        data.billDetail!.primaryReceiverInformation = data.billDetail!.receiverInformation
      }
      setLoading(false)
    } catch (error) {
      console.warn(error)
      setLoading(false)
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


  const onExxpenseForPlanning = async (): Promise<ResponseUseCase<any>> => {
    let res: ResponseUseCase<any> = {
      status: false,
      data: undefined,
      message: "",
    }

    let params = {
      "payment_method_id": data.billDetail?.payment_method_id,
      "money_account_id": data.billDetail?.money_account_id,
      "status": ExpenditureType.DONE, // 1: chưa chi, 2: hoàn thành, 3: đã hủy, 4: quá hạn      
      "payment_at": data.billDetail?.payment_date ? moment(data.billDetail?.payment_date).format("YYYY-MM-DD") : undefined, // Ngày thu bởi kế toán
      "accounts_receipt": data.billDetail?.real_bill_amount,  // Thực chi kế toán xác nhận
      "is_allocation": data.billDetail?.isAllocation ? 1 : 0, //1: có phân bổ, 0: chưa phân bổ
      "description": data?.billDetail?.receiverInformation?.reason_for_payment, // Nội dung
      "receiver_name": data?.billDetail?.receiverInformation?.receiver_name, // Người nộp ? data?.billDetail?.receiverInformation?.name, // Người nộp : undefined,
      "receiver_address": data?.billDetail?.receiverInformation?.address?.address ? data?.billDetail?.receiverInformation?.address?.address : undefined,
      "province": data?.billDetail?.receiverInformation?.address?.province ? data?.billDetail?.receiverInformation?.address?.province : undefined,
      "province_gso_id": data?.billDetail?.receiverInformation?.address?.province_gso_id ? data?.billDetail?.receiverInformation?.address?.province_gso_id : undefined,
      "district": data?.billDetail?.receiverInformation?.address?.district ? data?.billDetail?.receiverInformation?.address?.district : undefined,
      "district_gso_id": data?.billDetail?.receiverInformation?.address?.district_gso_id ? data?.billDetail?.receiverInformation?.address?.district_gso_id : undefined,
      "ward": data?.billDetail?.receiverInformation?.address?.ward ? data?.billDetail?.receiverInformation?.address?.ward : undefined,
      "ward_gso_id": data?.billDetail?.receiverInformation?.address?.ward_gso_id ? data?.billDetail?.receiverInformation?.address?.ward_gso_id : undefined,
      "allocation": undefined as any,

    }

    if (data.billDetail?.expense_type == REFFERENCE_EXPENDITURE_TYPE.ORDER || data.billDetail?.expense_type == REFFERENCE_EXPENDITURE_TYPE.OTHER) {
      let allocation = [
        {
          "order_id": Array.isArray(data.billDetail?.json_detail) ? data.billDetail?.json_detail[0]?.order_id : data.billDetail?.json_detail?.order_id || null,
          "amount": data.billDetail.real_bill_amount,
          "contract_id": null,
          "category": data.billDetail.category?.map(el => {
            return (
              {
                "content": el.name,
                "amount": el.amount,
                "income_expenses_category_id": el.id
              }
            )
          })
        }
      ]
      params.allocation = allocation
    }
    if (data.billDetail?.expense_type == REFFERENCE_EXPENDITURE_TYPE.CONTRACT) {
      let allocation = data.billDetail?.category?.map(el => {
        return (
          {
            "order_id": el.orderSelect?.id ? el.orderSelect?.id : null,
            "amount": el.amount,
            "contract_id": data.billDetail?.contract_id ? data.billDetail?.contract_id : null,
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

    let resApi = await AccountingAPI.updateExpensePlan(data.billDetail?.id, params)
    if (resApi.Status) {
      res.message = resApi.Message
      res.data = resApi.Data.data
      res.status = true
    }
    res.message = resApi.Message
    return res
  }


  const onClear = () => {
    setData(new DataPlanningExpenseBillDetailType());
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
    onRefresh,
    onExxpenseForPlanning: onExxpenseForPlanning,
    data: data,
    onSubmit: onSubmit,
    onClear,
  }
}
