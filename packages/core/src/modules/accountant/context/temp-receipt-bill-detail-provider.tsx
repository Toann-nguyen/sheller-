import { makeObservable, observable } from 'mobx';
import { observer } from 'mobx-react';
import moment from 'moment';
import React, { useContext, useEffect, useState } from 'react';
import { ROLE } from '../../../based/assets';
import { checkPermissionRole } from '../../../based/common';
import { AccountingAPI, CategoryInBillDetail, ContractAPI, MoneyColectionDataModel, OrderAPI } from '../../../based/servers';
import { AccountantBillConfirmType, BillType, InCommingPlanModel, REFFERENCE_RECEIPT_TYPE, ResponseUseCase } from '../../../models';
import { useCoreStores } from '../../../stores';
import { PlanningReceiptBillActionType } from './planning-receipt-bill-detail-provider';

export type RecieptBillDetailContextType = {
  data: DataRecieptBillDetailType;
  onClear: () => void;
  onSubmit: () => Promise<any>;
  onUpdateTempBill: () => Promise<ResponseUseCase<any>>;
  onReconciliation: () => Promise<ResponseUseCase<any>>;
  onReconfirmFail: () => Promise<ResponseUseCase<any>>;
  onReconfirmAgain: () => Promise<ResponseUseCase<any>>;
}

export class DataRecieptBillDetailType {
  @observable actionType: PlanningReceiptBillActionType = PlanningReceiptBillActionType.PAYNOW;
  @observable billDetail?: MoneyColectionDataModel = undefined;
  constructor() {
    makeObservable(this)
  }
  // get moneyAccountSelect() {
  //   return this.billDetail?.payment_method?.money_accounts?.find(item => item.id === this.billDetail?.money_account_id)
  // }
}

export const RecieptBillDetailContext = React.createContext<RecieptBillDetailContextType>({
  data: new DataRecieptBillDetailType(),
  onSubmit: () => new Promise<any>(() => { }),
  onUpdateTempBill: () => new Promise<any>(() => { }),
  onReconciliation: () => new Promise<any>(() => { }),
  onReconfirmFail: () => new Promise<any>(() => { }),
  onReconfirmAgain: () => new Promise<any>(() => { }),
  onClear: () => { },
})

export function useRecieptBillDetailContext(): RecieptBillDetailContextType {
  return useContext(RecieptBillDetailContext)
}

interface IProps {
  children: React.ReactNode;
  actionType?: PlanningReceiptBillActionType;
  bill?: InCommingPlanModel;
}

export const RecieptBillDetailProvider = observer(({ children, actionType, bill }: IProps) => {
  const zoomUsValue = useProviderBillDetailContext(actionType, bill)
  return <RecieptBillDetailContext.Provider value={zoomUsValue}>{children}</RecieptBillDetailContext.Provider>
})

function useProviderBillDetailContext(actionType, bill?: InCommingPlanModel): RecieptBillDetailContextType {
  const [data, setData] = useState<DataRecieptBillDetailType>(new DataRecieptBillDetailType())
  const { sessionStore } = useCoreStores()
  const isAccountant = checkPermissionRole(ROLE.ROLE_TYPE_OWS_ACCOUNTANT)

  useEffect(() => {
    data.actionType = actionType;
    if (actionType == PlanningReceiptBillActionType.PAYNOW || PlanningReceiptBillActionType.UPDATE) {
      inittCollection(bill)
    }
    if (actionType == PlanningReceiptBillActionType.RECONCILIATION) {
      initReconiliation(bill)
    }
    if (actionType == PlanningReceiptBillActionType.RECORFIRM) {
      innitDataToReconfirm(bill)
    }

  }, [actionType, bill])


  const inittCollection = async (bill) => {
    let newIocomplanBill = Object.assign(new MoneyColectionDataModel(), bill) as any;
    data.billDetail = newIocomplanBill
    data.billDetail!.primary_collecter.fullname = data.billDetail?.income_sheet_tmp?.payer_information?.collecter_name
    data.billDetail!.primary_collecter.id = data.billDetail?.income_sheet_tmp?.payer_information?.collecter_id
    data.billDetail!.collecter.fullname = sessionStore.profile?.fullname
    data.billDetail!.collecter.id = sessionStore.profile?.id
    data.billDetail!.real_bill_amount = bill?.amount ? bill?.amount?.toString() : ""
    data.billDetail!.payerInformation!.name = bill?.payer_name || ""
    data.billDetail!.payerInformation!.address!.address = bill?.payer_address || ""
    data.billDetail!.payerInformation!.address!.province = bill?.province || ""
    data.billDetail!.payerInformation!.address!.province_gso_id = bill?.province_gso_id || ""
    data.billDetail!.payerInformation!.address!.district = bill?.district || ""
    data.billDetail!.payerInformation!.address!.district_gso_id = bill?.district_gso_id || ""
    data.billDetail!.payerInformation!.address!.ward = bill?.ward || ""
    data.billDetail!.payerInformation!.address!.ward_gso_id = bill?.ward_gso_id || ""
    if (data.billDetail?.income_type == REFFERENCE_RECEIPT_TYPE.ORDER || data.billDetail?.order_id) {
      getDetailOrder(data.billDetail?.order_id)
      getSucgestionAllocationPlan(data.billDetail?.order_id, data.billDetail?.real_bill_amount);
    }
    if (data.billDetail?.income_type == REFFERENCE_RECEIPT_TYPE.CONTRACT || data.billDetail?.contract_id) {
      getDetailContract(data.billDetail.contract_id)
    }
  }

  const initReconiliation = async (bill) => {
    let newIocomplanBill = Object.assign(new MoneyColectionDataModel(), bill) as any;
    data.billDetail = newIocomplanBill
    data.billDetail!.primary_collecter.fullname = data.billDetail?.income_sheet_tmp?.payer_information?.collecter_name
    data.billDetail!.primary_collecter.id = data.billDetail?.income_sheet_tmp?.payer_information?.collecter_id
    data.billDetail!.collecter.fullname = sessionStore.profile?.fullname
    data.billDetail!.collecter.id = sessionStore.profile?.id
    data.billDetail!.payment_method_id = Number(data.billDetail?.income_sheet_tmp?.payment_method_id)
    data.billDetail!.real_bill_amount = data.billDetail?.income_sheet_tmp?.amount as string
    data.billDetail!.json_detail = data.billDetail?.income_sheet_tmp?.json_detail
    data.billDetail!.money_account_id = Number(data.billDetail?.income_sheet_tmp?.money_account_id)
    if (data.billDetail?.income_type == REFFERENCE_RECEIPT_TYPE.ORDER || data.billDetail?.order_id) {
      getDetailOrder(data.billDetail?.order_id)
      getSucgestionAllocationPlan(data.billDetail?.order_id, data.billDetail?.real_bill_amount);
    }
    if (data.billDetail?.income_type == REFFERENCE_RECEIPT_TYPE.CONTRACT || data.billDetail?.contract_id) {
      getDetailContract(data.billDetail.contract_id)
    }
  }


  const innitDataToReconfirm = async (bill) => {
    let newIocomplanBill = Object.assign(new MoneyColectionDataModel(), bill) as any;
    data.billDetail = newIocomplanBill
    data.billDetail!.primary_collecter.fullname = data.billDetail?.income_sheet_tmp?.payer_information?.collecter_name
    data.billDetail!.primary_collecter.id = data.billDetail?.income_sheet_tmp?.payer_information?.collecter_id
    data.billDetail!.collecter.fullname = sessionStore.profile?.fullname
    data.billDetail!.collecter.id = sessionStore.profile?.id
    data.billDetail!.payment_method_id = Number(data.billDetail?.income_sheet_tmp?.payment_method_id)
    data.billDetail!.real_bill_amount = data.billDetail?.income_sheet_tmp?.amount as string
    data.billDetail!.json_detail = data.billDetail?.income_sheet_tmp?.json_detail
    data.billDetail!.money_account_id = Number(data.billDetail?.income_sheet_tmp?.money_account_id)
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
        if (resApi.Data.data.order && resApi.Data.data.length > 0) {
          data.billDetail!.order = resApi.Data.data.order
          data.billDetail!.contract = resApi.Data.data
        }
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

  const onUpdateTempBill = async (): Promise<ResponseUseCase<any>> => {
    let res: ResponseUseCase<any> = {
      status: false,
      data: undefined,
      message: "",
    }

    let params = {}

    if (data.actionType == PlanningReceiptBillActionType.RECONCILIATION) {
      params = {
        "status": BillType.RECONCILIATION,
        "payment_at": data.billDetail?.payment_at,
        "accounts_receipt": data.billDetail,
        "confirm_mesage": data.billDetail?.confirm_mesage,
        "confirm_reason": data.billDetail?.select_confirm_reason.join(","), // 1, // Không đúng số tiền 2: Không đúng số tài khoản 3: Không nhận được khoản tiền nào cho thanh toán này 4: Không có đủ thông tin để đối soát 5: Khác
        "payment_method_id": data.billDetail?.payment_method_id,
        "money_account_id": data.billDetail?.money_account_id,
        "category": data.billDetail?.category?.map(el => {
          return {
            "content": el.name,
            "amount": el.amount,
            "income_expenses_category_id": el.id
          }
        }),
      }
    }

    let resApi = await AccountingAPI.confirmBill(data.billDetail?.id, params)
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
        "payment_method_id": data.billDetail?.payment_method_id,
        "money_account_id": data.billDetail?.money_account_id,
        "payment_at": isAccountant ? moment(data.billDetail?.collected_date).format("YYYY-MM-DD") : undefined, // Ngày thu bởi kế toán
        "accounts_receipt": isAccountant ? data.billDetail?.real_bill_amount : undefined,  // Thực thu kế toán xác nhận
        "payer_information": {
          "collecter_id": data?.billDetail?.collecter.id, // Id người thu tiền
          "collecter_name": data?.billDetail?.collecter.fullname // Tên người thu tiền
        },
        "confirm_mesage": data.billDetail?.confirm_mesage ? data.billDetail?.confirm_mesage : undefined,
        "confirm_reason": data.billDetail?.select_confirm_reason ? data.billDetail?.select_confirm_reason.join(",") : undefined, // 1, // Không đúng số tiền 2: Không đúng số tài khoản 3: Không nhận được khoản tiền nào cho thanh toán này 4: Không có đủ thông tin để đối soát 5: Khác
        "status": BillType.NOT_YET_DONE, // 1: chưa thu, 2: quá hạn, 3: Đối soát, 4: Xác minh lại, 5: hoàn thành, 6: thất bại, 7: đã hủy
        "income_type": data.billDetail?.income_type, // 1: order, 2: contract, 3: khác
        "json_detail": data.billDetail?.json_detail,
        "allocation": undefined as any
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
        // "payment_method_id": data.billDetail?.payment_method_id,
        // "money_account_id": data.billDetail?.money_account_id,
        "money_account_id_verify": data.billDetail?.money_account_id,
        "payment_method_id_verify": data.billDetail?.payment_method_id,
        "payment_at": isAccountant ? moment(data.billDetail?.collected_date).format("YYYY-MM-DD") : undefined, // Ngày thu bởi kế toán
        "accounts_receipt": isAccountant ? data.billDetail?.real_bill_amount : undefined,  // Thực thu kế toán xác nhận
        "confirm_mesage": data.billDetail?.confirm_mesage ? data.billDetail?.confirm_mesage : undefined,
        "confirm_reason": data.billDetail?.select_confirm_reason ? data.billDetail?.select_confirm_reason.join(",") : undefined, // 1, // Không đúng số tiền 2: Không đúng số tài khoản 3: Không nhận được khoản tiền nào cho thanh toán này 4: Không có đủ thông tin để đối soát 5: Khác
        "status": BillType.RECONFIRM, // 1: chưa thu, 2: quá hạn, 3: Đối soát, 4: Xác minh lại, 5: hoàn thành, 6: thất bại, 7: đã hủy
        "json_detail": data.billDetail?.json_detail,
        "income_type": data.billDetail?.income_type, // 1
        "payer_information": {
          "user_id": data.billDetail.collecter.id,
          "user_name": data.billDetail.collecter.fullname,
          "collecter_id": data.billDetail.primary_collecter.id, // Id người thu tiền
          "collecter_name": data.billDetail.primary_collecter.fullname // Tên người thu tiền
        },
        "allocation": undefined as any
      }
      params = object
    }
    if (data.billDetail?.accoutantConfirmType == AccountantBillConfirmType.REJECT) {
      let object = {
        "confirm_mesage": data.billDetail?.confirm_mesage ? data.billDetail?.confirm_mesage : undefined,
        "confirm_reason": data.billDetail?.select_confirm_reason ? data.billDetail?.select_confirm_reason.join(",") : undefined, // 1, // Không đúng số tiền 2: Không đúng số tài khoản 3: Không nhận được khoản tiền nào cho thanh toán này 4: Không có đủ thông tin để đối soát 5: Khác
        "status": BillType.FAIL, // 1: chưa thu, 2: quá hạn, 3: Đối soát, 4: Xác minh lại, 5: hoàn thành, 6: thất bại, 7: đã hủy
        "json_detail": data.billDetail?.json_detail,
        "income_type": data.billDetail?.income_type, // 1
        "payer_information": {
          "user_id": data.billDetail.collecter.id,
          "user_name": data.billDetail.collecter.fullname,
          "collecter_id": data.billDetail.primary_collecter.id, // Id người thu tiền
          "collecter_name": data.billDetail.primary_collecter.fullname // Tên người thu tiền
        },
        "allocation": undefined as any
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

  const onReconfirmFail = async (): Promise<ResponseUseCase<any>> => {
    let res: ResponseUseCase<any> = {
      status: false,
      data: undefined,
      message: "",
    }

    let params = {
      "status": BillType.RECONCILIATION,
      "sales_receipt": data.billDetail?.real_bill_amount,
      "sales_receipt_at": data.billDetail?.collected_date,
      "payment_method_id": data.billDetail?.payment_method_id,
      "money_account_id": data.billDetail?.money_account_id,
      "income_type": data.billDetail?.income_type, // 1: order, 2: contract, 3: khác
      "json_detail": data.billDetail?.json_detail,
      "payer_information": {
        "collecter_id": data.billDetail?.collecter.id, // Id người thu tiền
        "collecter_name": data.billDetail?.collecter.fullname // Tên người thu tiền
      },
      "allocation": undefined as any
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
  const onReconfirmAgain = async (): Promise<ResponseUseCase<any>> => {
    let res: ResponseUseCase<any> = {
      status: false,
      data: undefined,
      message: "",
    }

    let params = {
      "status": BillType.RECONCILIATION,
      "sales_receipt": data.billDetail?.real_bill_amount,
      "sales_receipt_at": data.billDetail?.collected_date,
      "payment_method_id": data.billDetail?.payment_method_id,
      "money_account_id": data.billDetail?.money_account_id,
      "income_type": data.billDetail?.income_type, // 1: order, 2: contract, 3: khác
      "json_detail": data.billDetail?.json_detail,
      "payer_information": {
        "collecter_id": data.billDetail?.collecter.id, // Id người thu tiền
        "collecter_name": data.billDetail?.collecter.fullname // Tên người thu tiền
      },
      "allocation": undefined as any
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

  const onClear = () => {
    setData(new DataRecieptBillDetailType());
  }

  const onSubmit = async (): Promise<any> => {
    try {

    } catch (e) {
      console.log(e);
    }
  }


  return {
    onReconfirmFail: onReconfirmFail,
    onReconfirmAgain: onReconfirmAgain,
    onReconciliation: onReconciliation,
    onUpdateTempBill: onUpdateTempBill,
    data: data,
    onSubmit: onSubmit,
    onClear,
  }
}
