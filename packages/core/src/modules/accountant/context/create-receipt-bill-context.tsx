import { observer } from "mobx-react";
import moment from "moment";
import { createContext, useContext, useEffect, useState } from "react";
import { ROLE } from "../../../based/assets";
import { checkPermissionRole } from "../../../based/common";
import { AccountingAPI, CategoryInBillDetail, ContractAPI, CreateReceiptParamModel, IOrder, InComePlanObjectHandleModel, MoneyColectionDataModel, PayeerInformation, ReceiptBillReferenceByContract, ReceiptBillReferenceByOrder, SupportAllocation } from "../../../based/servers";
import { AddressModel, BillType, ContractsModel, InCommingPlanModel, REFFERENCE_RECEIPT_TYPE, ResponseUseCase } from "../../../models";
import { useCoreStores } from "../../../stores";
import { useManagementAccountantBillsContext } from "./management-accountant-bills-context";

interface Iprop {
    children?: React.ReactNode;
}

export type CreateReceiptBillContextType = {
    data: CreateReceiptParamModel;
    setData: (data: CreateReceiptParamModel) => void;
    onSelectRefenecSubject: (item: any) => void;
    onCreateReceiptBillDraft: () => Promise<ResponseUseCase<any>>;
    getSucgestionAllocationPlan: (order_id, amount) => Promise<SupportAllocation[]>;
    clearData: () => void;
}

export const CreateReceiptBillContext = createContext<CreateReceiptBillContextType>(
    {
        setData: () => { },
        onSelectRefenecSubject: () => { },
        data: new CreateReceiptParamModel(),
        getSucgestionAllocationPlan: (order_id) => new Promise(() => { }),
        onCreateReceiptBillDraft: () => new Promise(() => { }),
        clearData: () => { throw "" },
    }
)

export function useCreateReceiptBillsContext(): CreateReceiptBillContextType {
    return useContext(CreateReceiptBillContext)
}

export const CreateReceiptBillProvider = observer(({ children }: Iprop) => {
    const zoomUsValue = useProviderCreateReceiptBillContext()

    return <CreateReceiptBillContext.Provider value={zoomUsValue}>{children}</CreateReceiptBillContext.Provider>
})

const useProviderCreateReceiptBillContext = (): CreateReceiptBillContextType => {
    let [data, setData] = useState<CreateReceiptParamModel>(new CreateReceiptParamModel())
    const { isCreateOrUpdate, setCreateOrUpdate, setActiveOpenScreen, itemUpdate } = useManagementAccountantBillsContext()
    const { sessionStore } = useCoreStores()

    useEffect(() => {
        if (itemUpdate) {
            initColection(itemUpdate.id!)
            data.step = 2;
        }
    }, [itemUpdate])

    const clearData = () => {
        setCreateOrUpdate(undefined)
        setActiveOpenScreen(undefined)
        let newData = new CreateReceiptParamModel();
        newData.payerInformation = new PayeerInformation()
        newData.payerInformation.address = new AddressModel()
        setData(newData);
    }

    const initColection = async (id) => {
        let res = await getTempReceiptBill(id!)
        if (res.status) {
            let newColection = Object.assign(new MoneyColectionDataModel(), res.data)
            data.collection = newColection
            data.collection.isAllocation = true
            data.referenceSubjectTypeToBIll = res.data?.income_type
            data.collection!.collecter.fullname = sessionStore.profile?.fullname
            data.collection!.collecter.id = sessionStore.profile?.id

            data.collection!.real_bill_amount = res.data?.amount ? res.data?.amount?.toString() : ""
            data.collection!.payerInformation!.name = res.data?.payer_name || ""
            data.collection!.payerInformation!.address!.address = res.data?.payer_address || ""
            data.collection!.payerInformation!.address!.province = res.data?.province || ""
            data.collection!.payerInformation!.address!.province_gso_id = res.data?.province_gso_id || ""
            data.collection!.payerInformation!.address!.district = res.data?.district || ""
            data.collection!.payerInformation!.address!.district_gso_id = res.data?.district_gso_id || ""
            data.collection!.payerInformation!.address!.ward = res.data?.ward || ""
            data.collection!.payerInformation!.address!.ward_gso_id = res.data?.ward_gso_id || ""
            if (res.data?.json_detail && res.data?.json_detail.length > 0) {
                data.collection.order_id = res.data?.json_detail[0].order_id
                data.collection.contract_id = res.data?.json_detail[0].contract_id
            }

            if (data.collection?.income_type == REFFERENCE_RECEIPT_TYPE.ORDER || data.collection?.order_id) {
                let susgestCategory = await getSucgestionAllocationPlan(data.collection.order_id, data.collection!.real_bill_amount)
                if (susgestCategory.length > 0) {
                    data.collection.category = susgestCategory.map(el => {
                        return Object.assign(new CategoryInBillDetail(), el)
                    })
                }
            }
            if (data.collection?.income_type == REFFERENCE_RECEIPT_TYPE.CONTRACT || data.collection?.contract_id) {
                getDetailContract(data.collection.contract_id)
            }

        }
    }

    const getDetailContract = async (contract_id) => {
        try {
            if (!contract_id) {
                return
            }
            let resApi = await ContractAPI.getContractDetail(contract_id)
            if (resApi.Status) {
                data.collection!.contract = resApi.Data.data
            }
        } catch (e) {
            console.warn(e);
        }
    }

    const getSucgestionAllocationPlan = async (order_id: any, amount) => {
        let mappingCategory: SupportAllocation[] = []
        try {
            if (!order_id) {
                return mappingCategory
            }
            let param = {
                amount: amount
            }
            let res = await AccountingAPI.getSusgestionAllocationPlan(order_id, param)
            if (res.Status) {
                mappingCategory = res.Data.data.map(el => {
                    let newCategory = new SupportAllocation()
                    newCategory.id = el.id
                    newCategory.name = el.name
                    newCategory.amount = el.amount
                    return newCategory
                })
            }
            return mappingCategory
        } catch (e) {
            console.warn(e);
            return mappingCategory
        }
    }

    const getTempReceiptBill = async (id: number) => {
        let res: ResponseUseCase<InCommingPlanModel> = {
            status: false,
            data: undefined,
            message: "",
        }

        let resApi = await AccountingAPI.detailTempBill(id)
        if (resApi.Status) {
            res.message = resApi.Message
            res.data = resApi.Data.data
            res.status = true
        }
        return res
    }

    const onCreateReceiptBillDraft = async (): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }

        let isAccountant = checkPermissionRole(ROLE.ROLE_TYPE_OWS_ACCOUNTANT)
        let params: any

        if (data.referenceSubjectTypeToBIll == REFFERENCE_RECEIPT_TYPE.ORDER) {

            params = {
                "json_detail": [{
                    "order_id": data.orderSelect?.id,
                    "contract_id": null
                }],
                "income_type": data.referenceSubjectTypeToBIll, // 1: Đơn hàng, 2: Hợp đồng, 3: Khác
                "amount": data.expect_bill_amount, // Tổng tiền phiếu thu
                "status": BillType.RECONCILIATION, // 1: chưa thu, 2: quá hạn, 3: Đối soát, 4: Xác minh lại, 5: hoàn thành, 6: thất bại, 7: đã hủy
                "order_id": data.orderSelect?.id,
                "contract_id": null,
                "payment_duedate": moment(data.payement_due_date).format("YYYY-MM-DD"), // Hạn thu
                "sales_receipt": !isAccountant ? data.collection?.real_bill_amount : undefined,    // Thu Sale
                "accounts_receipt": isAccountant ? data.collection?.real_bill_amount : undefined,  // Thực thu kế toán xác nhận
                "payer_information": {
                    "user_id": sessionStore.profile?.id,
                    "user_name": sessionStore.profile?.fullname
                },
                "reason": data?.payerInformation?.reason_for_payment, // Lí do
                "payer_name": data.payerInformation?.name, // Người nộp
                "payer_address": data.payerInformation?.address?.address, // Địa chỉ
                "province": data.payerInformation?.address?.province,
                "province_gso_id": data.payerInformation?.address?.province_gso_id,
                "district": data.payerInformation?.address?.district,
                "district_gso_id": data.payerInformation?.address?.district_gso_id,
                "ward": data.payerInformation?.address?.ward,
                "ward_gso_id": data.payerInformation?.address?.ward_gso_id,
                "income_plan_id": [],
                "allocation": undefined as any,

                "payment_method_id": data.collection?.payment_method_id,
                "money_account_id": data.collection?.money_account_id,
                "sales_receipt_at": !isAccountant ? moment(data.collection?.collected_date).format("YYYY-MM-DD") : undefined, // Ngày thu bởi sale
                "payment_at": isAccountant ? moment(data.collection?.collected_date).format("YYYY-MM-DD") : undefined, // Ngày thu bởi kế toán
            }
            if (data.orderSelect?.income_plan && data.orderSelect.income_plan.length > 0) {
                let chosePlan = data.orderSelect.income_plan.filter(el => el.isCheck == true)
                if (chosePlan.length > 0) {
                    params.income_plan_id = chosePlan.map(el => el.id)
                }
            }

        }

        if (data.referenceSubjectTypeToBIll == REFFERENCE_RECEIPT_TYPE.CONTRACT) {
            params = {
                "json_detail": [{
                    "order_id": null,
                    "contract_id": data.contractSelect?.id,
                }],
                "income_type": data.referenceSubjectTypeToBIll, // 1: Đơn hàng, 2: Hợp đồng, 3: Khác
                "amount": data.expect_bill_amount, // Tổng tiền phiếu thu
                "status": BillType.RECONCILIATION, // 1: chưa thu, 2: quá hạn, 3: Đối soát, 4: Xác minh lại, 5: hoàn thành, 6: thất bại, 7: đã hủy
                "contract_id": data.contractSelect?.id,
                "order_id": null,
                "payment_duedate": moment(data.payement_due_date).format("YYYY-MM-DD"), // Hạn thu
                "sales_receipt": !isAccountant ? data.collection?.real_bill_amount : undefined,    // Thu Sale
                "accounts_receipt": isAccountant ? data.collection?.real_bill_amount : undefined,  // Thực thu kế toán xác nhận
                "payer_information": {
                    "user_id": sessionStore.profile?.id,
                    "user_name": sessionStore.profile?.fullname
                },
                "reason": data?.payerInformation?.reason_for_payment, // Lí do
                "payer_name": data.payerInformation?.name, // Người nộp
                "payer_address": data.payerInformation?.address?.address, // Địa chỉ
                "province": data.payerInformation?.address?.province,
                "province_gso_id": data.payerInformation?.address?.province_gso_id,
                "district": data.payerInformation?.address?.district,
                "district_gso_id": data.payerInformation?.address?.district_gso_id,
                "ward": data.payerInformation?.address?.ward,
                "ward_gso_id": data.payerInformation?.address?.ward_gso_id,
                "income_plan_id": [],
                "allocation": undefined as any,

                "payment_method_id": data.collection?.payment_method_id,
                "money_account_id": data.collection?.money_account_id,
                "sales_receipt_at": !isAccountant ? moment(data.collection?.collected_date).format("YYYY-MM-DD") : undefined, // Ngày thu bởi sale
                "payment_at": isAccountant ? moment(data.collection?.collected_date).format("YYYY-MM-DD") : undefined, // Ngày thu bởi kế toán
            }
            if (data.orderSelect?.income_plan && data.orderSelect.income_plan.length > 0) {
                let chosePlan = data.orderSelect.income_plan.filter(el => el.isCheck == true)
                if (chosePlan.length > 0) {
                    params.income_plan_id = chosePlan.map(el => el.id)
                }
            }

        }

        if (data.referenceSubjectTypeToBIll == REFFERENCE_RECEIPT_TYPE.OTHER) {
            params = {
                "order_id": null,
                "contract_id": null,
                "json_detail": [{
                    "order_id": null,
                    "contract_id": null
                }],
                "income_type": data.referenceSubjectTypeToBIll, // 1: Đơn hàng, 2: Hợp đồng, 3: Khác
                "amount": data.expect_bill_amount, // Tổng tiền phiếu thu
                "status": BillType.RECONCILIATION, // 1: chưa thu, 2: quá hạn, 3: Đối soát, 4: Xác minh lại, 5: hoàn thành, 6: thất bại, 7: đã hủy
                "payment_duedate": moment(data.payement_due_date).format("YYYY-MM-DD"), // Hạn thu
                "sales_receipt": !isAccountant ? data.collection?.real_bill_amount : undefined,    // Thu Sale
                "accounts_receipt": isAccountant ? data.collection?.real_bill_amount : undefined,  // Thực thu kế toán xác nhận
                "payer_information": {
                    "user_id": sessionStore.profile?.id,
                    "user_name": sessionStore.profile?.fullname
                },
                "reason": data?.payerInformation?.reason_for_payment, // Lí do
                "payer_name": data.payerInformation?.name, // Người nộp
                "payer_address": data.payerInformation?.address?.address, // Địa chỉ
                "province": data.payerInformation?.address?.province,
                "province_gso_id": data.payerInformation?.address?.province_gso_id,
                "district": data.payerInformation?.address?.district,
                "district_gso_id": data.payerInformation?.address?.district_gso_id,
                "ward": data.payerInformation?.address?.ward,
                "ward_gso_id": data.payerInformation?.address?.ward_gso_id,
                "income_plan_id": [],
                "allocation": undefined as any,

                "payment_method_id": data.collection?.payment_method_id,
                "money_account_id": data.collection?.money_account_id,
                "sales_receipt_at": !isAccountant ? moment(data.collection?.collected_date).format("YYYY-MM-DD") : undefined, // Ngày thu bởi sale
                "payment_at": isAccountant ? moment(data.collection?.collected_date).format("YYYY-MM-DD") : undefined, // Ngày thu bởi kế toán
            }
        }

        if (isAccountant && (data.collection?.income_type == REFFERENCE_RECEIPT_TYPE.ORDER)) {
            let allocation = [
                {
                    "order_id": data.orderSelect?.id,
                    "amount": data.collection.real_bill_amount,
                    "contract_id": null,
                    "category": data.collection.category?.map(el => {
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
        if (isAccountant && (data.collection?.income_type == REFFERENCE_RECEIPT_TYPE.OTHER)) {
            let allocation = [
                {
                    "order_id": null,
                    "amount": data.collection.real_bill_amount,
                    "contract_id": null,
                    "category": data.collection.category?.map(el => {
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
        if (isAccountant && data.collection?.income_type == REFFERENCE_RECEIPT_TYPE.CONTRACT) {
            let allocation = data.collection?.category?.map(el => {
                return {
                    "order_id": el.orderSelect?.id,
                    "amount": el.amount,
                    "contract_id": data.contractSelect?.id,
                    "category": el.subCategory?.map(x => {
                        return (
                            {
                                "content": x.name,
                                "amount": x.amount,
                                "income_expenses_category_id": x.id
                            }
                        )
                    })
                }
            })
            params.allocation = allocation
        }

        let resApi = await AccountingAPI.createTempBill(params)
        if (resApi.Status) {
            res.message = resApi.Message
            res.data = resApi.Data.data
            res.status = true
            // initColection(resApi.Data.data.id)
        }
        res.message = resApi.Message
        return res

    }

    const mappingOrderToReferenceSubject = (item: IOrder) => {
        let newOrderSelect = Object.assign(new ReceiptBillReferenceByOrder(), item)
        if (newOrderSelect.income_plan && newOrderSelect.income_plan.length > 0) {
            newOrderSelect.income_plan = newOrderSelect.income_plan.map(el => {
                let newPlan = Object.assign(new InComePlanObjectHandleModel(), el)
                if (el.status == BillType.NOT_YET_DONE || el.status == BillType.OVERDUE) {
                    newPlan.isCheck = true
                }
                return newPlan
            })
        }
        data!.payerInformation!.address = item.buyer_address_info ? item.buyer_address_info as  AddressModel : new AddressModel()
        data!.payerInformation!.name = item.buyer_name ? item.buyer_name : ""
        data!.payerInformation!.reason_for_payment = "Thanh toán cho đơn hàng" + " " + item.code
        data.orderSelect = newOrderSelect
        data.payement_due_date = moment()
        data.expect_bill_amount = String(data.orderSelect.totalUnColectionInBill)
    }

    const mappingContractToReferenceSubject = (item: ContractsModel) => {
        let newContractSelect = Object.assign(new ReceiptBillReferenceByContract(), item)
        if (newContractSelect.income_plan && newContractSelect.income_plan.length > 0) {
            newContractSelect.income_plan = newContractSelect.income_plan.map(el => {
                let newPlan = Object.assign(new InComePlanObjectHandleModel(), el)
                if (el.status == BillType.NOT_YET_DONE || el.status == BillType.OVERDUE) {
                    newPlan.isCheck = true
                }
                return newPlan
            })
        }
        data!.payerInformation!.address = new AddressModel()
        data!.payerInformation!.name = item.contract_customer_serialized_data?.object_name ? item.contract_customer_serialized_data.object_name : ""
        data!.payerInformation!.reason_for_payment = "Thanh toán cho hợp đồng" + " " + item.contract_number
        data.contractSelect = newContractSelect
        data.payement_due_date = moment()
        data.expect_bill_amount = String(data.contractSelect.totalUnColectionInBill)
    }

    const mappingOtherToReferenceSubject = (item: any) => {
        data.payerInformation = new PayeerInformation()
        data.payement_due_date = moment()
    }

    const onSelectRefenecSubject = (item: any) => {
        try {
            if (data.referenceSubjectTypeToBIll == REFFERENCE_RECEIPT_TYPE.ORDER) {
                mappingOrderToReferenceSubject(item)
            }
            if (data.referenceSubjectTypeToBIll == REFFERENCE_RECEIPT_TYPE.CONTRACT) {
                mappingContractToReferenceSubject(item)
            }
            if (data.referenceSubjectTypeToBIll == REFFERENCE_RECEIPT_TYPE.OTHER) {
                mappingOtherToReferenceSubject(item)
            }
        }
        catch (e) {
            console.warn(e);
        }
    }

    return {
        setData,
        getSucgestionAllocationPlan: getSucgestionAllocationPlan,
        onSelectRefenecSubject: onSelectRefenecSubject,
        data: data,
        onCreateReceiptBillDraft: onCreateReceiptBillDraft,
        clearData: clearData,
    }
}






