import { observer } from "mobx-react";
import moment from "moment";
import { createContext, useContext, useEffect, useState } from "react";
import { generateCodeFromApiResponse } from "../../../based/common";
import { AccountingAPI, CreateSpendingPlanDataModel, ExpenditureBillReferenceByContract, ExpenditureBillReferenceByOrder, IOrder, RecieverInformation, SystemAPI } from "../../../based/servers";
import { AddressModel, ContractsModel, ExpenditureType, POPUP_CREATE_EXPENDITURE_TYPE, REFFERENCE_EXPENDITURE_TYPE, ResponseUseCase, SpendingPlanModel } from "../../../models";
import { useCoreStores } from "../../../stores";
import { useManagementExpenditureBillsContext } from "./management-expenditure-bills-context";

interface Iprop {
    children?: React.ReactNode;
}

export type CreatePlanningExpenditureBillContextType = {
    data: CreateSpendingPlanDataModel;
    setData: (data: CreateSpendingPlanDataModel) => void;
    onSelectRefenecSubjectV2: (item: any) => void;
    onCreateSpendingPlan: () => Promise<ResponseUseCase<any>>;
    onDeleteSpendingPlan: (id) => Promise<ResponseUseCase<any>>;
    clearData: () => void;
}

export const CreatePlanningExpenditureBillContext = createContext<CreatePlanningExpenditureBillContextType>(
    {
        setData: () => { throw "" },
        onSelectRefenecSubjectV2: () => { throw "" },
        data: new CreateSpendingPlanDataModel(),
        onCreateSpendingPlan: () => new Promise(() => { }),
        onDeleteSpendingPlan: () => new Promise(() => { }),
        clearData: () => { throw "" },
    }
)

export function useCreatePlanningExpenditureBillsContext(): CreatePlanningExpenditureBillContextType {
    return useContext(CreatePlanningExpenditureBillContext)
}

export const CreatePlanningExpenditureBillProvider = observer(({ children }: Iprop) => {
    const zoomUsValue = useProviderCreatePlanningExpenditureBillContext()

    return <CreatePlanningExpenditureBillContext.Provider value={zoomUsValue}>{children}</CreatePlanningExpenditureBillContext.Provider>
})

const useProviderCreatePlanningExpenditureBillContext = (): CreatePlanningExpenditureBillContextType => {
    let [data, setData] = useState<CreateSpendingPlanDataModel>(new CreateSpendingPlanDataModel())
    const { isCreateOrUpdate, activeOpenScreen, setCreateOrUpdate, setActiveOpenScreen } = useManagementExpenditureBillsContext()
    const { sessionStore } = useCoreStores()
    useEffect(() => {
        if (isCreateOrUpdate) {
            if (activeOpenScreen === POPUP_CREATE_EXPENDITURE_TYPE.PLANNING_BILL) {
                getCodeByType()
            }
        }

    }, [isCreateOrUpdate])

    const getCodeByType = async () => {
        let param = {
            "type": "KHC",
            "group_by": "date"
        }
        let res = await SystemAPI.getCodeByType(param)
        if (res.Status) {
            let code = generateCodeFromApiResponse(res.Data.data)
            data.code = code
        }
        return res
    }

    const clearData = () => {
        setCreateOrUpdate(undefined)
        setActiveOpenScreen(undefined)
        let newData = new CreateSpendingPlanDataModel();
        newData.receiverInformation = new RecieverInformation()
        newData.receiverInformation.address = new AddressModel()
        setData(newData);
    }

    const onDeleteSpendingPlan = async (id: number) => {
        let res: ResponseUseCase<SpendingPlanModel> = {
            status: false,
            data: undefined,
            message: "",
        }

        let resApi = await AccountingAPI.onCancelExpensePlan({ id: id })
        if (resApi.Status) {
            res.message = resApi.Message
            res.data = resApi.Data.data
            res.status = true
        }
        res.message = resApi.Message
        return res
    }

    const onCreateSpendingPlan = async (): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }

        let params: any

        if (data.referenceSubjectTypeToPlanning == REFFERENCE_EXPENDITURE_TYPE.ORDER) {
            params = {
                "code": data.code,
                "expense_type": data.referenceSubjectTypeToPlanning, // 1: Đơn hàng, 2: Hợp đồng, 3: Khác
                "expected_amount": data.expect_bill_amount, // Tổng tiền phiếu chi
                "status": ExpenditureType.UNPAY, // 1: chưa chi, 2: hoàn thành, 3: đã hủy, 4: quá hạn
                "description": data.receiverInformation?.reason_for_payment, // Nội dung
                "expected_date": moment(data.payement_due_date).format("YYYY-MM-DD"), // Hạn chi
                "receiver_type": data.receiverInformation.receiver_type,  // 1: Nhân viên, 2 contact, 3 khách hàng, 4 doanh nghiệp, 5 khác
                "receiver_id": data.receiverInformation.receiver_id,
                "receiver_name": data.receiverInformation.receiver_name, // Người nhận
                "receiver_information": {
                    "user_id": sessionStore.profile?.id,
                    "user_name": sessionStore.profile?.fullname,
                    "receiver_id": data.receiverInformation.receiver_id,
                    "receiver_name": data.receiverInformation.receiver_name, // Người nhận
                },
                "json_detail": {
                    "order_id": data.orderSelect?.id,
                    "contract_id": null
                },
                "is_periodic": data.periodic ? 1 : 0, // 1: định kỳ, 0: không định kỳ
                "expense_plans": undefined
            }
        }

        if (data.referenceSubjectTypeToPlanning == REFFERENCE_EXPENDITURE_TYPE.CONTRACT) {
            params = {
                "code": data.code,
                "expense_type": data.referenceSubjectTypeToPlanning, // 1: Đơn hàng, 2: Hợp đồng, 3: Khác
                "expected_amount": data.expect_bill_amount, // Tổng tiền phiếu chi
                "status": ExpenditureType.UNPAY, // 1: chưa chi, 2: hoàn thành, 3: đã hủy, 4: quá hạn
                "description": data.receiverInformation?.reason_for_payment, // Nội dung
                "expected_date": moment(data.payement_due_date).format("YYYY-MM-DD"), // Hạn chi
                "receiver_type": data.receiverInformation.receiver_type,  // 1: Nhân viên, 2 contact, 3 khách hàng, 4 doanh nghiệp, 5 khác
                "receiver_id": data.receiverInformation.receiver_id,
                "receiver_name": data.receiverInformation.receiver_name, // Người nhận
                "receiver_information": {
                    "user_id": sessionStore.profile?.id,
                    "user_name": sessionStore.profile?.fullname,
                    "receiver_id": data.receiverInformation.receiver_id,
                    "receiver_name": data.receiverInformation.receiver_name, // Người nhận
                },
                "json_detail": {
                    "order_id": null,
                    "contract_id": data.contractSelect?.id
                },
                "is_periodic": data.periodic ? 1 : 0, // 1: định kỳ, 0: không định kỳ
                "expense_plans": data.periodic ? data.spending_plan?.map(el => {
                    return {
                        "expected_amount": el.amount,
                        "expected_date": moment(el.date).format("YYYY-MM-DD"),
                    }
                }) : undefined
            }
        }
        if (data.referenceSubjectTypeToPlanning == REFFERENCE_EXPENDITURE_TYPE.OTHER) {
            params = {
                "code": data.code,
                "expense_type": data.referenceSubjectTypeToPlanning, // 1: Đơn hàng, 2: Hợp đồng, 3: Khác
                "expected_amount": data.expect_bill_amount, // Tổng tiền phiếu chi
                "status": ExpenditureType.UNPAY, // 1: chưa chi, 2: hoàn thành, 3: đã hủy, 4: quá hạn
                "description": data.receiverInformation?.reason_for_payment, // Nội dung
                "expected_date": moment(data.payement_due_date).format("YYYY-MM-DD"),
                "receiver_type": data.receiverInformation.receiver_type,  // 1: Nhân viên, 2 contact, 3 khách hàng, 4 doanh nghiệp, 5 khác
                "receiver_id": data.receiverInformation.receiver_id,
                "receiver_name": data.receiverInformation.receiver_name, // Người nhận
                "receiver_information": {
                    "user_id": sessionStore.profile?.id,
                    "user_name": sessionStore.profile?.fullname,
                    "receiver_id": data.receiverInformation.receiver_id,
                    "receiver_name": data.receiverInformation.receiver_name, // Người nhận
                },
                "json_detail": {
                    "order_id": null,
                    "contract_id": null
                },
                "is_periodic": data.periodic ? 1 : 0, // 1: định kỳ, 0: không định kỳ
                "expense_plans": data.periodic ? data.spending_plan?.map(el => {
                    return {
                        "expected_amount": el.amount,
                        "expected_date": moment(el.date).format("YYYY-MM-DD"),
                    }
                }) : undefined
            }
        }

        let resApi = await AccountingAPI.createNewExpensePlan(params)
        if (resApi.Status) {
            res.message = resApi.Message
            res.data = resApi.Data.data
            res.status = true
        }
        res.message = resApi.Message
        return res
    }

    const mappingOrderToReferenceSubject = (item: IOrder) => {
        let newOrderSelect = Object.assign(new ExpenditureBillReferenceByOrder(), item)
        data!.receiverInformation!.reason_for_payment = "Chi tiền cho đơn hàng " + item.code
        data.orderSelect = newOrderSelect
    }

    const mappingContractToReferenceSubject = (item: ContractsModel) => {
        let newContractSelect = Object.assign(new ExpenditureBillReferenceByContract(), item)
        data!.receiverInformation!.reason_for_payment = "Chi tiền cho hợp đồng " + item.contract_number
        data.contractSelect = newContractSelect
    }

    const mappingOtherToReferenceSubject = (item: any) => {
        data.receiverInformation = new RecieverInformation()
    }

    const onSelectRefenecSubjectV2 = (item: any) => {
        if (data.referenceSubjectTypeToPlanning == REFFERENCE_EXPENDITURE_TYPE.ORDER) {
            mappingOrderToReferenceSubject(item)
        }
        if (data.referenceSubjectTypeToPlanning == REFFERENCE_EXPENDITURE_TYPE.CONTRACT) {
            mappingContractToReferenceSubject(item)
        }
        if (data.referenceSubjectTypeToPlanning == REFFERENCE_EXPENDITURE_TYPE.OTHER) {
            mappingOtherToReferenceSubject(item)
        }
    }


    return {
        setData,
        onDeleteSpendingPlan: onDeleteSpendingPlan,
        onSelectRefenecSubjectV2: onSelectRefenecSubjectV2,
        data: data,
        onCreateSpendingPlan: onCreateSpendingPlan,
        clearData: clearData,
    }
}






