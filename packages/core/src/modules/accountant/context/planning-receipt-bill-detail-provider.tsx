import { makeObservable, observable } from 'mobx';
import { observer } from 'mobx-react';
import moment from 'moment';
import React, { useCallback, useContext, useEffect, useState } from 'react';
import { ROLE } from '../../../based/assets';
import { checkPermissionRole } from '../../../based/common';
import { AccountingAPI, CategoryInBillDetail, ContractAPI, MoneyColectionDataModel, OrderAPI, PaymentsAPI } from '../../../based/servers';
import { AccountantBillConfirmType, BillType, InCommingPlanModel, RECONFIRM_SOLUTION, REFFERENCE_RECEIPT_TYPE, ResponseUseCase } from '../../../models';
import { useCoreStores } from '../../../stores';
export enum PlanningReceiptBillActionType {
  PAYNOW = 1,
  RECONCILIATION = 2,
  UPDATE = 3,
  RECORFIRM = 4,
  CANCEL_CONFIRM = 6,
  DOWNLOAD = 7,
  PRINT = 8,
}
export type PlanningReceiptBillDetailContextType = {
  data: DataPlanningReceiptBillDetailType;
  onClear: () => void;
  onRefresh: () => void;
  onSubmit: () => Promise<any>;
  onColectMoneyForPlanning: () => Promise<ResponseUseCase<any>>;
  loading?: boolean
  setLoading?: (value: boolean) => void
  onUpdateTempBill: () => Promise<ResponseUseCase<any>>;
  onReconciliation: () => Promise<ResponseUseCase<any>>;
  cancelTempBill: () => Promise<ResponseUseCase<any>>;
  onReconfirmAgain: () => Promise<ResponseUseCase<any>>;
}

export class DataPlanningReceiptBillDetailType {
  @observable actionType: PlanningReceiptBillActionType = PlanningReceiptBillActionType.PAYNOW;
  @observable billDetail?: MoneyColectionDataModel = undefined;
  constructor() {
    makeObservable(this)
  }
  // get moneyAccountSelect() {
  //   return this.billDetail?.payment_method?.money_accounts?.find(item => item.id === this.billDetail?.money_account_id)
  // }
}

export const PlanningReceiptBillDetailContext = React.createContext<PlanningReceiptBillDetailContextType>({
  data: new DataPlanningReceiptBillDetailType(),
  onSubmit: () => new Promise<any>(() => { }),
  onColectMoneyForPlanning: () => new Promise<any>(() => { }),
  onClear: () => { },
  onRefresh: () => { },
  loading: false,
  setLoading: (value: boolean) => { },
  onUpdateTempBill: () => new Promise<any>(() => { }),
  onReconciliation: () => new Promise<any>(() => { }),
  cancelTempBill: () => new Promise<any>(() => { }),
  onReconfirmAgain: () => new Promise<any>(() => { }),
})

export function usePlanningReceiptBillDetailContext(): PlanningReceiptBillDetailContextType {
  return useContext(PlanningReceiptBillDetailContext)
}

interface IProps {
  children: React.ReactNode;
  refresh?: () => void;
  actionType?: PlanningReceiptBillActionType;
  bill?: InCommingPlanModel;
}

export const PlanningReceiptBillDetailProvider = observer(({ children, actionType, bill, refresh }: IProps) => {
  const zoomUsValue = useProviderBillDetailContext(actionType, bill, refresh)
  return <PlanningReceiptBillDetailContext.Provider value={zoomUsValue}>{children}</PlanningReceiptBillDetailContext.Provider>
})

function useProviderBillDetailContext(actionType, bill?: InCommingPlanModel, refresh?: any): PlanningReceiptBillDetailContextType {
  const [data, setData] = useState<DataPlanningReceiptBillDetailType>(new DataPlanningReceiptBillDetailType())
  const { sessionStore, cacheStore } = useCoreStores()
  const [loading, setLoading] = useState<boolean>(false)
  const isAccountant = checkPermissionRole(ROLE.ROLE_TYPE_OWS_ACCOUNTANT)

  const onRefresh = useCallback(() => {
    data.actionType = actionType;
    if (actionType == PlanningReceiptBillActionType.PAYNOW) {
      inittCollection(bill)
    }
    if (actionType == PlanningReceiptBillActionType.UPDATE) {
      initUpdate(bill)
    }
    if (actionType == PlanningReceiptBillActionType.RECONCILIATION) {
      initReconiliation(bill)
    }
    if (actionType == PlanningReceiptBillActionType.RECORFIRM) {
      innitDataToReconfirm(bill)
    }
  }, [actionType, bill])

  useEffect(() => {
    onRefresh()
  }, [])

  const getDetialIncomeSheeTemp = async (id) => {
    let res: ResponseUseCase<any> = {
      status: false,
      data: undefined,
      message: "",
    }

    let resApi = await AccountingAPI.detailTempBill(id)
    if (resApi.Status) {
      res.data = resApi.Data.data
      res.status = true
    }
    return res
  }

  const initUpdate = async (bill) => {
    try {
      setLoading(true)
      let res = await getDetialIncomeSheeTemp(bill.id)
      let inComsheetTemp: InCommingPlanModel = res.data
      if (res.status) {
        let newIocomplanBill = new MoneyColectionDataModel()
        data.billDetail = newIocomplanBill
        data.billDetail.income_sheet_tmp = inComsheetTemp
        data.billDetail!.order = inComsheetTemp.order
        data.billDetail!.contract = inComsheetTemp.contract
        data.billDetail!.payment_duedate = inComsheetTemp.payment_duedate
        data.billDetail!.amount = inComsheetTemp.amount
        data.billDetail!.order_id = inComsheetTemp.json_detail![0].order_id
        data.billDetail!.contract_id = inComsheetTemp.json_detail![0].contract_id
        data.billDetail!.collecter.fullname = inComsheetTemp.payer_information?.collecter_name
        data.billDetail!.collecter.id = inComsheetTemp.payer_information?.collecter_id
        data.billDetail!.controller.id = sessionStore.profile?.id
        data.billDetail!.controller.fullname = sessionStore.profile?.fullname
        data.billDetail!.json_detail = inComsheetTemp.json_detail
        data.billDetail!.created_at = inComsheetTemp.created_at
        data.billDetail!.collected_date = inComsheetTemp.sales_receipt_at ? moment(inComsheetTemp.sales_receipt_at) : moment()
        data.billDetail!.money_account = inComsheetTemp.money_account
        data.billDetail!.payment_method = inComsheetTemp.payment_method
        data.billDetail!.money_account_id = inComsheetTemp.money_account?.id
        data.billDetail!.payment_method_id = inComsheetTemp.payment_method?.id
        data.billDetail!.income_type = inComsheetTemp.income_type
        data.billDetail!.real_bill_amount = inComsheetTemp?.sales_receipt ? inComsheetTemp?.sales_receipt?.toString() : ""
        data.billDetail!.payerInformation!.name = inComsheetTemp?.payer_name || ""
        data.billDetail!.payerInformation!.reason_for_payment = inComsheetTemp?.reason || ""
        data.billDetail!.payerInformation!.address!.address = inComsheetTemp?.payer_address || ""
        data.billDetail!.payerInformation!.address!.province = inComsheetTemp?.province || ""
        data.billDetail!.payerInformation!.address!.province_gso_id = inComsheetTemp?.province_gso_id || ""
        data.billDetail!.payerInformation!.address!.district = inComsheetTemp?.district || ""
        data.billDetail!.payerInformation!.address!.district_gso_id = inComsheetTemp?.district_gso_id || ""
        data.billDetail!.payerInformation!.address!.ward = inComsheetTemp?.ward || ""
        data.billDetail!.payerInformation!.address!.ward_gso_id = inComsheetTemp?.ward_gso_id || ""
        if (data.billDetail?.income_type == REFFERENCE_RECEIPT_TYPE.ORDER || data.billDetail?.order_id) {
          await Promise.all([
            getSucgestionAllocationPlan(data.billDetail?.order_id, data.billDetail?.real_bill_amount)
          ]);
        }
      }
      setLoading(false)
    } catch (error) {
      setLoading(false)
      console.log(error)
    }
  }

  const initReconiliation = async (bill) => {
    try {
      setLoading(true)
      let res = await getDetialIncomeSheeTemp(bill.id)
      let inComsheetTemp: InCommingPlanModel = res.data
      if (res.status) {
        data.billDetail = new MoneyColectionDataModel()
        data.billDetail.income_sheet_tmp = inComsheetTemp
        data.billDetail!.amount = inComsheetTemp.amount
        data.billDetail!.order = inComsheetTemp.order
        data.billDetail!.payment_duedate = inComsheetTemp.payment_duedate
        data.billDetail!.order_id = inComsheetTemp.json_detail![0].order_id
        data.billDetail!.contract_id = inComsheetTemp.json_detail![0].contract_id
        data.billDetail!.collecter.fullname = inComsheetTemp.payer_information?.collecter_name
        data.billDetail!.collecter.id = inComsheetTemp.payer_information?.collecter_id
        data.billDetail!.controller.id = sessionStore.profile?.id
        data.billDetail!.controller.fullname = sessionStore.profile?.fullname
        data.billDetail!.json_detail = inComsheetTemp.json_detail
        data.billDetail!.created_at = inComsheetTemp.created_at
        data.billDetail!.collected_date = inComsheetTemp.sales_receipt_at ? moment(inComsheetTemp.sales_receipt_at) : moment()
        data.billDetail!.money_account = inComsheetTemp.money_account
        data.billDetail!.payment_method = inComsheetTemp.payment_method
        data.billDetail!.money_account_id = inComsheetTemp.money_account?.id
        data.billDetail!.payment_method_id = inComsheetTemp.payment_method?.id
        data.billDetail!.income_type = inComsheetTemp.income_type
        data.billDetail!.real_bill_amount = inComsheetTemp?.sales_receipt ? inComsheetTemp?.sales_receipt?.toString() : ""
        data.billDetail!.payerInformation!.name = inComsheetTemp?.payer_name || ""
        data.billDetail!.payerInformation!.reason_for_payment = inComsheetTemp?.reason || ""
        data.billDetail!.payerInformation!.address!.address = inComsheetTemp?.payer_address || ""
        data.billDetail!.payerInformation!.address!.province = inComsheetTemp?.province || ""
        data.billDetail!.payerInformation!.address!.province_gso_id = inComsheetTemp?.province_gso_id || ""
        data.billDetail!.payerInformation!.address!.district = inComsheetTemp?.district || ""
        data.billDetail!.payerInformation!.address!.district_gso_id = inComsheetTemp?.district_gso_id || ""
        data.billDetail!.payerInformation!.address!.ward = inComsheetTemp?.ward || ""
        data.billDetail!.payerInformation!.address!.ward_gso_id = inComsheetTemp?.ward_gso_id || ""
        if (data.billDetail?.income_type == REFFERENCE_RECEIPT_TYPE.ORDER || data.billDetail?.order_id) {
          await Promise.all([
            getSucgestionAllocationPlan(data.billDetail?.order_id, data.billDetail?.real_bill_amount)
          ]);
        }
      }
      setLoading(false)
    } catch (error) {
      setLoading(false)
      console.log(error)
    }
  }

  const innitDataToReconfirm = async (bill) => {
    try {
      setLoading(true)
      let res = await getDetialIncomeSheeTemp(bill.id)
      let inComsheetTemp: InCommingPlanModel = res.data
      if (res.status) {
        let newIocomplanBill = new MoneyColectionDataModel()
        data.billDetail = newIocomplanBill
        data.billDetail.income_sheet_tmp = inComsheetTemp
        data.billDetail!.amount = inComsheetTemp.amount
        data.billDetail!.order = inComsheetTemp.order
        data.billDetail!.contract = inComsheetTemp.contract
        data.billDetail!.payment_duedate = inComsheetTemp.payment_duedate
        data.billDetail!.order_id = inComsheetTemp.json_detail![0].order_id
        data.billDetail!.contract_id = inComsheetTemp.json_detail![0].contract_id
        data.billDetail!.collecter.fullname = inComsheetTemp.payer_information?.collecter_name
        data.billDetail!.collecter.id = inComsheetTemp.payer_information?.collecter_id
        data.billDetail!.controller.id = sessionStore.profile?.id
        data.billDetail!.controller.fullname = sessionStore.profile?.fullname
        data.billDetail!.json_detail = inComsheetTemp.json_detail
        data.billDetail!.created_at = inComsheetTemp.created_at
        data.billDetail!.collected_date = inComsheetTemp.sales_receipt_at ? moment(inComsheetTemp.sales_receipt_at) : moment()
        data.billDetail!.money_account = inComsheetTemp.money_account_verify
        data.billDetail!.payment_method = inComsheetTemp.payment_method_verify
        data.billDetail!.money_account_id = inComsheetTemp.money_account_verify?.id
        data.billDetail!.payment_method_id = inComsheetTemp.payment_method_verify?.id
        data.billDetail!.income_type = inComsheetTemp.income_type
        data.billDetail!.real_bill_amount = inComsheetTemp?.accounts_receipt ? inComsheetTemp?.accounts_receipt?.toString() : ""
        data.billDetail!.payerInformation!.name = inComsheetTemp?.payer_name || ""
        data.billDetail!.payerInformation!.reason_for_payment = inComsheetTemp?.reason || ""
        data.billDetail!.payerInformation!.address!.address = inComsheetTemp?.payer_address || ""
        data.billDetail!.payerInformation!.address!.province = inComsheetTemp?.province || ""
        data.billDetail!.payerInformation!.address!.province_gso_id = inComsheetTemp?.province_gso_id || ""
        data.billDetail!.payerInformation!.address!.district = inComsheetTemp?.district || ""
        data.billDetail!.payerInformation!.address!.district_gso_id = inComsheetTemp?.district_gso_id || ""
        data.billDetail!.payerInformation!.address!.ward = inComsheetTemp?.ward || ""
        data.billDetail!.payerInformation!.address!.ward_gso_id = inComsheetTemp?.ward_gso_id || ""
        if (data.billDetail?.income_type == REFFERENCE_RECEIPT_TYPE.ORDER || data.billDetail?.order_id) {
          await Promise.all([
            getDetailOrder(data.billDetail?.order_id),
            getSucgestionAllocationPlan(data.billDetail?.order_id, data.billDetail?.real_bill_amount)
          ]);
        }
        if (data.billDetail?.income_type == REFFERENCE_RECEIPT_TYPE.CONTRACT || data.billDetail?.contract_id) {
          await Promise.all([
            getDetailContract(data.billDetail?.contract_id),
          ]);
        }
      }
      setLoading(false)
    } catch (error) {
      setLoading(false)
      console.log(error)
    }
  }

  const inittCollection = async (bill) => {
    try {
      setLoading(true)
      let newIocomplanBill = Object.assign(new MoneyColectionDataModel(), bill) as any;
      data.billDetail = newIocomplanBill
      data.billDetail!.collecter.fullname = sessionStore.profile?.fullname
      data.billDetail!.collecter.id = sessionStore.profile?.id
      data.billDetail!.real_bill_amount = bill?.amount ? bill?.amount?.toString() : ""
      data.billDetail!.payerInformation!.name = bill?.payer_name || ""
      data.billDetail!.payerInformation!.reason_for_payment = bill.reason || ""
      data.billDetail!.payerInformation!.address!.address = bill?.payer_address || ""
      data.billDetail!.payerInformation!.address!.province = bill?.province || ""
      data.billDetail!.payerInformation!.address!.province_gso_id = bill?.province_gso_id || ""
      data.billDetail!.payerInformation!.address!.district = bill?.district || ""
      data.billDetail!.payerInformation!.address!.district_gso_id = bill?.district_gso_id || ""
      data.billDetail!.payerInformation!.address!.ward = bill?.ward || ""
      data.billDetail!.payerInformation!.address!.ward_gso_id = bill?.ward_gso_id || ""
      data.billDetail!.payment_method = cacheStore.listPaymentMethods.find(item => item.id === data.billDetail?.payment_method_id)
      if (data.billDetail?.income_type == REFFERENCE_RECEIPT_TYPE.ORDER || data.billDetail?.order_id) {
        await Promise.all([
          getDetailOrder(data.billDetail?.order_id),
          getSucgestionAllocationPlan(data.billDetail?.order_id, data.billDetail?.real_bill_amount),
        ]);
      }
      if (data.billDetail?.income_type == REFFERENCE_RECEIPT_TYPE.CONTRACT || data.billDetail?.contract_id) {
        await Promise.all([
          getDetailContract(data.billDetail?.contract_id),
        ]);
      }
      setLoading(false)
    } catch (error) {
      console.log(error)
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

  const getDetailOrder = async (order_id) => {
    try {
      if (!order_id) {
        return
      }
      let resApi = await OrderAPI.detailOrders(order_id)
      if (resApi.Status) {
        data.billDetail!.order = resApi.Data.data
        if (!data.billDetail?.province_gso_id) {
          data.billDetail!.payerInformation!.address!.address = data.billDetail?.order?.buyer_address_info?.address || ""
          data.billDetail!.payerInformation!.address!.province = data.billDetail?.order?.buyer_address_info?.province || ""
          data.billDetail!.payerInformation!.address!.province_gso_id = data.billDetail?.order?.buyer_address_info?.province_gso_id || ""
          data.billDetail!.payerInformation!.address!.district = data.billDetail?.order?.buyer_address_info?.district || ""
          data.billDetail!.payerInformation!.address!.district_gso_id = data.billDetail?.order?.buyer_address_info?.district_gso_id || ""
          data.billDetail!.payerInformation!.address!.ward = data.billDetail?.order?.buyer_address_info?.ward || ""
          data.billDetail!.payerInformation!.address!.ward_gso_id = data.billDetail?.order?.buyer_address_info?.ward_gso_id || ""
        }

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

  const getSucgestionAllocationPlan = async (order_id, amount) => {
    try {
      if (!order_id) {
        return
      }
      let param = {
        amount: amount
      }
      let res = await AccountingAPI.getSusgestionAllocationPlan(order_id, param)
      if (res.Status) {
        data.billDetail!.category = res.Data.data.map(el => {
          let newCategory = new CategoryInBillDetail()
          newCategory.id = el.id
          newCategory.name = el.name
          newCategory.amount = el.amount
          return newCategory
        })
      }
    } catch (e) {
      console.warn(e);
    }
  }

  const onColectMoneyForPlanning = async (): Promise<ResponseUseCase<any>> => {
    let res: ResponseUseCase<any> = {
      status: false,
      data: undefined,
      message: "",
    }

    let params = {
      "order_id": data.billDetail?.order_id ? data.billDetail?.order_id : null,
      "contract_id": data.billDetail?.contract_id ? data.billDetail?.contract_id : null,
      "json_detail": [{
        "order_id": data.billDetail?.order_id ? data.billDetail?.order_id : null,
        "contract_id": data.billDetail?.contract_id ? data.billDetail?.contract_id : null,
      }],
      "payment_method_id": data.billDetail?.payment_method_id,
      "money_account_id": data.billDetail?.money_account_id,
      "sales_receipt_at": !isAccountant ? moment(data.billDetail?.collected_date).format("YYYY-MM-DD") : undefined, // Ngày thu bởi sale
      "payment_at": isAccountant ? moment(data.billDetail?.collected_date).format("YYYY-MM-DD") : undefined, // Ngày thu bởi kế toán
      "sales_receipt": !isAccountant ? data.billDetail?.real_bill_amount : undefined,    // Thu Sale
      "accounts_receipt": isAccountant ? data.billDetail?.real_bill_amount : undefined,  // Thực thu kế toán xác nhận
      "payer_information": {
        "collecter_id": data?.billDetail?.collecter.id, // Id người thu tiền
        "collecter_name": data?.billDetail?.collecter.fullname // Tên người thu tiền
      },
      "status": BillType.RECONCILIATION, // 1: chưa thu, 2: quá hạn, 3: Đối soát, 4: Xác minh lại, 5: hoàn thành, 6: thất bại, 7: đã hủy
      "income_type": data.billDetail?.income_type, // 1: order, 2: contract, 3: khác
      "payer_name": data?.billDetail?.payerInformation?.name, // Người nộp ? data?.billDetail?.payerInformation?.name, // Người nộp : undefined,
      "reason": data.billDetail?.payerInformation?.reason_for_payment,
      "payer_address": data?.billDetail?.payerInformation?.address?.address ? data?.billDetail?.payerInformation?.address?.address : undefined,
      "province": data?.billDetail?.payerInformation?.address?.province ? data?.billDetail?.payerInformation?.address?.province : undefined,
      "province_gso_id": data?.billDetail?.payerInformation?.address?.province_gso_id ? data?.billDetail?.payerInformation?.address?.province_gso_id : undefined,
      "district": data?.billDetail?.payerInformation?.address?.district ? data?.billDetail?.payerInformation?.address?.district : undefined,
      "district_gso_id": data?.billDetail?.payerInformation?.address?.district_gso_id ? data?.billDetail?.payerInformation?.address?.district_gso_id : undefined,
      "ward": data?.billDetail?.payerInformation?.address?.ward ? data?.billDetail?.payerInformation?.address?.ward : undefined,
      "ward_gso_id": data?.billDetail?.payerInformation?.address?.ward_gso_id ? data?.billDetail?.payerInformation?.address?.ward_gso_id : undefined,
      "allocation": undefined as any,
    }

    if (isAccountant && data.billDetail?.income_type == REFFERENCE_RECEIPT_TYPE.ORDER) {
      let allocation = [
        {
          "order_id": data.billDetail.order_id,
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
    if (isAccountant && data.billDetail?.income_type == REFFERENCE_RECEIPT_TYPE.OTHER) {
      let allocation = [
        {
          "order_id": null,
          "contract_id": null,
          "amount": data.billDetail.real_bill_amount,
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
    if (isAccountant && data.billDetail?.income_type == REFFERENCE_RECEIPT_TYPE.CONTRACT) {
      let allocation = data.billDetail?.category?.map(el => {
        return (
          {
            "order_id": el.orderSelect?.id,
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

    let resApi = await AccountingAPI.updateIncomePlan(data.billDetail?.id, params)
    if (resApi.Status) {
      res.message = resApi.Message
      res.data = resApi.Data.data
      res.status = true
      refresh && refresh()
    }
    res.message = resApi.Message
    return res
  }

  const onUpdateTempBill = async (): Promise<ResponseUseCase<any>> => {
    let res: ResponseUseCase<any> = {
      status: false,
      data: undefined,
      message: "",
    }
    let params = {
      "payment_method_id": data.billDetail?.payment_method_id,
      "money_account_id": data.billDetail?.money_account_id,
      "sales_receipt": data.billDetail?.real_bill_amount,
      "sales_receipt_at": moment(data.billDetail?.collected_date).format("YYYY-MM-DD"),
      // "payer_information": {
      //   "collecter_id": data?.billDetail?.collecter.id, // Id người thu tiền
      //   "collecter_name": data?.billDetail?.collecter.fullname // Tên người thu tiền
      // },
      "status": BillType.RECONCILIATION, // 1: chưa thu, 2: quá hạn, 3: Đối soát, 4: Xác minh lại, 5: hoàn thành, 6: thất bại, 7: đã hủy
      "income_type": data.billDetail?.income_type, // 1: order, 2: contract, 3: khác
      "json_detail": data.billDetail?.json_detail ? data.billDetail?.json_detail : [{
        "order_id": data.billDetail?.order_id ? data.billDetail?.order_id : null,
        "contract_id": data.billDetail?.contract_id ? data.billDetail?.contract_id : null,
      }],
      "reason": data.billDetail?.payerInformation?.reason_for_payment,
      "payer_name": data?.billDetail?.payerInformation?.name, // Người nộp ? data?.billDetail?.payerInformation?.name, // Người nộp : undefined,
      "payer_address": data?.billDetail?.payerInformation?.address?.address ? data?.billDetail?.payerInformation?.address?.address : undefined,
      "province": data?.billDetail?.payerInformation?.address?.province ? data?.billDetail?.payerInformation?.address?.province : undefined,
      "province_gso_id": data?.billDetail?.payerInformation?.address?.province_gso_id ? data?.billDetail?.payerInformation?.address?.province_gso_id : undefined,
      "district": data?.billDetail?.payerInformation?.address?.district ? data?.billDetail?.payerInformation?.address?.district : undefined,
      "district_gso_id": data?.billDetail?.payerInformation?.address?.district_gso_id ? data?.billDetail?.payerInformation?.address?.district_gso_id : undefined,
      "ward": data?.billDetail?.payerInformation?.address?.ward ? data?.billDetail?.payerInformation?.address?.ward : undefined,
      "ward_gso_id": data?.billDetail?.payerInformation?.address?.ward_gso_id ? data?.billDetail?.payerInformation?.address?.ward_gso_id : undefined,
      "allocation": undefined as any,
    }

    let resApi = await AccountingAPI.updateTempBill(data?.billDetail?.income_sheet_tmp?.id, params)
    if (resApi.Status) {
      res.message = resApi.Message
      res.data = resApi.Data.data
      res.status = true
    }
    res.message = resApi.Message
    return res
  }

  const onReconciliation = async (): Promise<ResponseUseCase<any>> => {
    let res: ResponseUseCase<any> = {
      status: false,
      data: undefined,
      message: "",
    }

    let params: any
    if (data.billDetail?.accoutantConfirmType == AccountantBillConfirmType.PAY_FULL_CORRECT) {
      let object = {
        // "payment_method_id": data.billDetail?.payment_method_id,
        // "money_account_id": data.billDetail?.money_account_id,
        "payment_at": isAccountant ? moment(data.billDetail?.collected_date).format("YYYY-MM-DD") : undefined, // Ngày thu bởi kế toán
        "accounts_receipt": isAccountant ? data.billDetail?.real_bill_amount : undefined,  // Thực thu kế toán xác nhận
        // "payer_information": {
        //   "collecter_id": data?.billDetail?.collecter.id, // Id người thu tiền
        //   "collecter_name": data?.billDetail?.collecter.fullname // Tên người thu tiền
        // },
        "confirm_mesage": data.billDetail?.confirm_mesage ? data.billDetail?.confirm_mesage : undefined,
        "confirm_reason": data.billDetail?.select_confirm_reason ? data.billDetail?.select_confirm_reason.join(",") : undefined, // 1, // Không đúng số tiền 2: Không đúng số tài khoản 3: Không nhận được khoản tiền nào cho thanh toán này 4: Không có đủ thông tin để đối soát 5: Khác
        "status": BillType.RECONCILIATION, // 1: chưa thu, 2: quá hạn, 3: Đối soát, 4: Xác minh lại, 5: hoàn thành, 6: thất bại, 7: đã hủy
        "income_type": data.billDetail?.income_type, // 1: order, 2: contract, 3: khác
        "json_detail": data.billDetail?.json_detail ? data.billDetail?.json_detail : [{
          "order_id": data.billDetail?.order_id ? data.billDetail?.order_id : null,
          "contract_id": data.billDetail?.contract_id ? data.billDetail?.contract_id : null,
        }],
        "allocation": undefined as any,
      }
      if (isAccountant && data.billDetail?.income_type == REFFERENCE_RECEIPT_TYPE.ORDER) {
        let allocation = [
          {
            "order_id": data.billDetail.order_id,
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
        object.allocation = allocation
      }
      if (isAccountant && data.billDetail?.income_type == REFFERENCE_RECEIPT_TYPE.CONTRACT) {
        let allocation = data.billDetail?.category?.map(el => {
          return (
            {
              "order_id": el.orderSelect?.id,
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
        object.allocation = allocation
      }
      params = object
    }
    if (data.billDetail?.accoutantConfirmType == AccountantBillConfirmType.RECONFIRM) {
      let object = {
        // "payment_method_id": data.billDetail?.income_sheet_tmp,
        // "money_account_id": data.billDetail?.money_account_id,
        "money_account_id_verify": data.billDetail?.money_account_id,
        "payment_method_id_verify": data.billDetail?.payment_method_id,
        "payment_at": isAccountant ? moment(data.billDetail?.collected_date).format("YYYY-MM-DD") : undefined, // Ngày thu bởi kế toán
        "accounts_receipt": isAccountant ? data.billDetail?.real_bill_amount : undefined,  // Thực thu kế toán xác nhận
        "confirm_mesage": data.billDetail?.confirm_mesage ? data.billDetail?.confirm_mesage : undefined,
        "confirm_reason": data.billDetail?.select_confirm_reason ? data.billDetail?.select_confirm_reason.join(",") : undefined, // 1, // Không đúng số tiền 2: Không đúng số tài khoản 3: Không nhận được khoản tiền nào cho thanh toán này 4: Không có đủ thông tin để đối soát 5: Khác
        "status": BillType.RECONFIRM, // 1: chưa thu, 2: quá hạn, 3: Đối soát, 4: Xác minh lại, 5: hoàn thành, 6: thất bại, 7: đã hủy
        "json_detail": data.billDetail?.json_detail ? data.billDetail?.json_detail : [{
          "order_id": data.billDetail?.order_id ? data.billDetail?.order_id : null,
          "contract_id": data.billDetail?.contract_id ? data.billDetail?.contract_id : null,
        }],
        "income_type": data.billDetail?.income_type, // 1
        "allocation": undefined as any,
      }
      params = object
    }

    let resApi = await AccountingAPI.updateTempBill(data.billDetail?.income_sheet_tmp?.id, params)
    if (resApi.Status) {
      res.message = resApi.Message
      res.data = resApi.Data.data
      res.status = true
    }
    res.message = resApi.Message
    return res
  }


  const cancelTempBill = async (): Promise<ResponseUseCase<any>> => {
    let res: ResponseUseCase<any> = {
      status: false,
      data: undefined,
      message: "",
    }

    let params = {
      id: data.billDetail?.income_sheet_tmp?.id,
    }

    let resApi = await AccountingAPI.cancelTempBill(params)
    if (resApi.Status) {
      res.message = resApi.Message
      res.data = resApi.Data.data
      res.status = true
    }
    res.message = resApi.Message
    return res
  }


  const onReconfirmAgain = async (): Promise<ResponseUseCase<any>> => {
    let res: ResponseUseCase<any> = {
      status: false,
      data: undefined,
      message: "",
    }

    let params: any

    if (data.billDetail?.optionActive == RECONFIRM_SOLUTION.CHANGE_ACCOUNT) {
      params = {
        "payment_method_id": data.billDetail?.payment_method_id,
        "money_account_id": data.billDetail?.money_account_id,
        "status": BillType.RECONCILIATION, // 1: chưa thu, 2: quá hạn, 3: Đối soát, 4: Xác minh lại, 5: hoàn thành, 6: thất bại, 7: đã hủy
        "is_update_money_account": 1, //1: cập nhật tài khoản người nhận, 0
        "is_update_payer_info": 0,
        "is_update_amount": 0,
      }

    }
    if (data.billDetail?.optionActive == RECONFIRM_SOLUTION.UPDATE) {
      params = {
        "is_update_amount": data.billDetail?.is_update_amount ? 1 : 0, // 1: cập nhật số tiền, 0: không
        "sales_receipt": data.billDetail?.real_bill_amount,
        "is_update_money_account": data.billDetail?.is_update_money_account ? 1 : 0, //1: cập nhật tài khoản người nhận, 0
        "payment_method_id": data.billDetail?.payment_method_id,
        "status": BillType.RECONCILIATION, // 1: chưa thu, 2: quá hạn, 3: Đối soát, 4: Xác minh lại, 5: hoàn thành, 6: thất bại, 7: đã hủy
        "money_account_id": data.billDetail?.money_account_id,
        "is_update_payer_info": data.billDetail?.is_update_payer_info ? 1 : 0, //1 ; 0
        "payer_name": data.billDetail?.payerInformation.name,
        "payer_phone_number": data.billDetail?.payerInformation.payer_phone_number,
        "payer_address": data.billDetail?.payerInformation?.address?.address,
        "province": data.billDetail?.payerInformation?.address?.province,
        "province_gso_id": data.billDetail?.payerInformation?.address?.province_gso_id,
        "district": data.billDetail?.payerInformation?.address?.district,
        "district_gso_id": data.billDetail?.payerInformation?.address?.district_gso_id,
        "ward": data.billDetail?.payerInformation?.address?.ward,
        "ward_gso_id": data.billDetail?.payerInformation?.address?.ward_gso_id,
      }
    }

    let resApi = await AccountingAPI.updateTempBillReceiver(data.billDetail?.income_sheet_tmp?.id, params)
    if (resApi.Status) {
      res.message = resApi.Message
      res.data = resApi.Data.data
      res.status = true
    }
    res.message = resApi.Message
    return res
  }

  const onClear = () => {
    setData(new DataPlanningReceiptBillDetailType());
  }

  const onSubmit = async (): Promise<any> => {
    try {

    } catch (e) {
      console.log(e);
    }
  }


  return {
    onUpdateTempBill,
    loading,
    onRefresh,
    setLoading,
    onReconciliation,
    cancelTempBill,
    onReconfirmAgain,
    onColectMoneyForPlanning: onColectMoneyForPlanning,
    data: data,
    onSubmit: onSubmit,
    onClear,
  }
}
