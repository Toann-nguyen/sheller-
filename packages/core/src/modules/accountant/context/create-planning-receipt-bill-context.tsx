import { observer } from "mobx-react";
import moment from "moment";
import { createContext, useContext, useEffect, useState } from "react";
import { AccountingAPI, ContractAPI, CreateInComePlanDataModel, IOrder, OrderAPI, PayeerInformation, ReceiptBillReferenceByContract, ReceiptBillReferenceByOrder } from "../../../based/servers";
import { AddressModel, BillType, ContractsModel, InCommingPlanModel, REFFERENCE_RECEIPT_TYPE, ResponseUseCase } from "../../../models";
import { useCoreStores } from "../../../stores";
import { useManagementAccountantBillsContext } from "./management-accountant-bills-context";

interface Iprop {
    children?: React.ReactNode;
}

export type CreatePlanningReceiptBillContextType = {
    data: CreateInComePlanDataModel;
    setData: (data: CreateInComePlanDataModel) => void;
    onSelectRefenecSubjectV2: (item: any) => void;
    onCreateInComePlan: () => Promise<ResponseUseCase<any>>;
    onDeleteIncomePlan: (id) => Promise<ResponseUseCase<any>>;
    onRefreshOrderSlect: () => Promise<ResponseUseCase<any>>;
    getOrderDetail: (id: number) => Promise<ResponseUseCase<any>>;
    onRefreshContractSelect: () => Promise<ResponseUseCase<any>>;
    clearData: () => void;
}

export const CreatePlanningReceiptBillContext = createContext<CreatePlanningReceiptBillContextType>(
    {
        setData: () => { throw "" },
        onSelectRefenecSubjectV2: () => { throw "" },
        data: new CreateInComePlanDataModel(),
        onCreateInComePlan: () => new Promise(() => { }),
        onDeleteIncomePlan: () => new Promise(() => { }),
        onRefreshOrderSlect: () => new Promise(() => { }),
        onRefreshContractSelect: () => new Promise(() => { }),
        getOrderDetail: (id: number) => new Promise(() => { }),
        clearData: () => { throw "" },
    }
)

export function useCreatePlanningReceiptBillsContext(): CreatePlanningReceiptBillContextType {
    return useContext(CreatePlanningReceiptBillContext)
}

export const CreatePlanningReceiptBillProvider = observer(({ children }: Iprop) => {
    const zoomUsValue = useProviderCreatePlanningReceiptBillContext()

    return <CreatePlanningReceiptBillContext.Provider value={zoomUsValue}>{children}</CreatePlanningReceiptBillContext.Provider>
})

const useProviderCreatePlanningReceiptBillContext = (): CreatePlanningReceiptBillContextType => {
    let [data, setData] = useState<CreateInComePlanDataModel>(new CreateInComePlanDataModel())
    const { isCreateOrUpdate, setCreateOrUpdate, setActiveOpenScreen } = useManagementAccountantBillsContext()
    const { sessionStore } = useCoreStores()
    useEffect(() => {

    }, [isCreateOrUpdate])

    const clearData = () => {
        setCreateOrUpdate(undefined)
        setActiveOpenScreen(undefined)
        let newData = new CreateInComePlanDataModel();
        newData.payerInformation = new PayeerInformation()
        newData.payerInformation.address = new AddressModel()
        setData(newData);
    }

    const getOrderDetail = async (id: number) => {
        let res: ResponseUseCase<InCommingPlanModel> = {
            status: false,
            data: undefined,
            message: "",
        }
        let params = {
            include: "sales_order_items"
        }

        let resApi = await OrderAPI.detailOrdersV2(id, params)
        if (resApi.Status) {
            res.message = resApi.Message
            res.data = resApi.Data.data
            res.status = true
        }
        res.message = resApi.Message
        return res
    }


    const onDeleteIncomePlan = async (id: number) => {
        let res: ResponseUseCase<InCommingPlanModel> = {
            status: false,
            data: undefined,
            message: "",
        }

        let resApi = await AccountingAPI.onCancelIncomeplan({ id: id })
        if (resApi.Status) {
            res.message = resApi.Message
            res.data = resApi.Data.data
            res.status = true
        }
        res.message = resApi.Message
        return res
    }

    const onRefreshOrderSlect = async (): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }
        let resApi = await OrderAPI.detailOrdersV2(data.orderSelect?.id)
        if (resApi.Status) {
            let order = resApi.Data.data
            let newOrderSelect = Object.assign(new ReceiptBillReferenceByOrder(), order)
            data.orderSelect = newOrderSelect
            res.status = true
        }
        return res
    }
    const onRefreshContractSelect = async (): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }
        let resApi = await ContractAPI.getContractDetail(data.contractSelect?.id)
        if (resApi.Status) {
            let contract = resApi.Data.data
            let newContractSelect = Object.assign(new ReceiptBillReferenceByContract(), contract)
            data.contractSelect = newContractSelect
            res.status = true
        }
        return res
    }


    const onCreateInComePlan = async (): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }

        let params: any

        if (data.referenceSubjectTypeToPlanning == REFFERENCE_RECEIPT_TYPE.ORDER) {
            params = {
                "is_periodic": data.periodic ? 1 : 0,  // 1: định kỳ, 0: không định kỳ
                "income_type": data.referenceSubjectTypeToPlanning, // 1: Đơn hàng, 2: Hợp đồng, 3: Khác
                "order_id": data.orderSelect?.id,
                "amount": data.expect_bill_amount,
                "status": BillType.NOT_YET_DONE,
                "payer_information": {
                    "user_id": sessionStore.profile?.id,
                    "user_name": sessionStore.profile?.fullname
                },
                "payment_duedate": data.payement_due_date ? moment(data.payement_due_date).format("YYYY-MM-DD") : undefined, // Hạn thu
                "reason": data.payerInformation?.reason_for_payment, // Lí do
                "payer_name": data.payerInformation?.name, // Người nộp
                "payer_address": data.payerInformation?.address?.address, // Địa chỉ
                "province": data.payerInformation?.address?.province,
                "province_gso_id": data.payerInformation?.address?.province_gso_id,
                "district": data.payerInformation?.address?.district,
                "district_gso_id": data.payerInformation?.address?.district_gso_id,
                "ward": data.payerInformation?.address?.ward,
                "ward_gso_id": data.payerInformation?.address?.ward_gso_id,
            }
        }

        if (data.referenceSubjectTypeToPlanning == REFFERENCE_RECEIPT_TYPE.CONTRACT) {
            params = {
                "is_periodic": data.periodic ? 1 : 0,  // 1: định kỳ, 0: không định kỳ
                "income_type": data.referenceSubjectTypeToPlanning, // 1: Đơn hàng, 2: Hợp đồng, 3: Khác
                "contract_id": data.contractSelect?.id,
                "amount": data.expect_bill_amount,
                "status": BillType.NOT_YET_DONE,
                "payer_information": {
                    "user_id": sessionStore.profile?.id,
                    "user_name": sessionStore.profile?.fullname
                },
                "payment_duedate": data.payement_due_date ? moment(data.payement_due_date).format("YYYY-MM-DD") : undefined,
                "reason": data.payerInformation?.reason_for_payment, // Lí do
                "payer_name": data.payerInformation?.name, // Người nộp
                "payer_address": data.payerInformation?.address?.address, // Địa chỉ
                "province": data.payerInformation?.address?.province,
                "province_gso_id": data.payerInformation?.address?.province_gso_id,
                "district": data.payerInformation?.address?.district,
                "district_gso_id": data.payerInformation?.address?.district_gso_id,
                "ward": data.payerInformation?.address?.ward,
                "ward_gso_id": data.payerInformation?.address?.ward_gso_id,
                "income_plans": data.periodic ? data.income_plans.map(el => {
                    return {
                        "amount": el.amount,
                        "payment_duedate": el.date ? moment(el.date).format("YYYY-MM-DD") : undefined
                    }
                }) : null
            }
        }

        if (data.referenceSubjectTypeToPlanning == REFFERENCE_RECEIPT_TYPE.OTHER) {
            params = {
                "is_periodic": data.periodic ? 1 : 0,  // 1: định kỳ, 0: không định kỳ
                "income_type": data.referenceSubjectTypeToPlanning, // 1: Đơn hàng, 2: Hợp đồng, 3: Khác
                "amount": data.expect_bill_amount,
                "status": BillType.NOT_YET_DONE,
                "payer_information": {
                    "user_id": sessionStore.profile?.id,
                    "user_name": sessionStore.profile?.fullname
                },
                "payment_duedate": data.payement_due_date ? moment(data.payement_due_date).format("YYYY-MM-DD") : undefined,
                "reason": data.payerInformation?.reason_for_payment, // Lí do
                "payer_name": data.payerInformation?.name, // Người nộp
                "payer_address": data.payerInformation?.address?.address, // Địa chỉ
                "province": data.payerInformation?.address?.province,
                "province_gso_id": data.payerInformation?.address?.province_gso_id,
                "district": data.payerInformation?.address?.district,
                "district_gso_id": data.payerInformation?.address?.district_gso_id,
                "ward": data.payerInformation?.address?.ward,
                "ward_gso_id": data.payerInformation?.address?.ward_gso_id,
                "income_plans": data.periodic ? data.income_plans.map(el => {
                    return {
                        "amount": el.amount,
                        "payment_duedate": el.date ? moment(el.date).format("YYYY-MM-DD") : undefined
                    }
                }) : null
            }
        }

        let resApi = await AccountingAPI.createNewIncomeplan(params)
        if (resApi.Status) {
            res.message = resApi.Message
            res.data = resApi.Data.data
            res.status = true
        }
        res.message = resApi.Message
        return res
    }

    const mappingOrderToReferenceSubject = (item: IOrder) => {
        let newOrderSelect = Object.assign(new ReceiptBillReferenceByOrder(), item)
        data!.payerInformation!.address = item.buyer_address_info ? item.buyer_address_info : new AddressModel()
        data!.payerInformation!.name = item.buyer_name ? item.buyer_name : ""
        data.orderSelect = newOrderSelect
    }

    const mappingContractToReferenceSubject = (item: ContractsModel) => {
        let newContractSelect = Object.assign(new ReceiptBillReferenceByContract(), item)
        data!.payerInformation!.address = item?.shipping_vendors?.shipping_address ? item?.shipping_vendors?.shipping_address : new AddressModel()
        data!.payerInformation!.name = item.contract_customer_serialized_data?.object_name ? item.contract_customer_serialized_data.object_name : ""
        data.contractSelect = newContractSelect
    }

    const mappingOtherToReferenceSubject = (item: any) => {
        data.payerInformation = new PayeerInformation()
    }

    const onSelectRefenecSubjectV2 = (item: any) => {
        if (data.referenceSubjectTypeToPlanning == REFFERENCE_RECEIPT_TYPE.ORDER) {
            mappingOrderToReferenceSubject(item)
        }
        if (data.referenceSubjectTypeToPlanning == REFFERENCE_RECEIPT_TYPE.CONTRACT) {
            mappingContractToReferenceSubject(item)
        }
        if (data.referenceSubjectTypeToPlanning == REFFERENCE_RECEIPT_TYPE.OTHER) {
            mappingOtherToReferenceSubject(item)
        }
    }


    return {
        setData,
        getOrderDetail: getOrderDetail,
        onRefreshContractSelect: onRefreshContractSelect,
        onRefreshOrderSlect: onRefreshOrderSlect,
        onDeleteIncomePlan: onDeleteIncomePlan,
        onSelectRefenecSubjectV2: onSelectRefenecSubjectV2,
        data: data,
        onCreateInComePlan: onCreateInComePlan,
        clearData: clearData,
    }
}






