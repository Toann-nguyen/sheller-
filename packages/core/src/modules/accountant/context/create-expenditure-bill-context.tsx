import { observer } from "mobx-react";
import moment from "moment";
import { createContext, useContext, useState } from "react";
import { AccountingAPI, BankAccountAPI, ExpenditureBillReferenceByContract, ExpenditureBillReferenceByOrder, IOrder, RecieverInformation, SupportAllocation } from "../../../based/servers";
import { CreateExpenditureParamModel } from "../../../based/servers/params/expnediture-bill.param";
import { AccountBankingContactModel, AccountTransferMoneyModel, AddressModel, BANK_ACCOUNT_TYPE, BanksModel, ContractsModel, ExpenditureType, REFFERENCE_EXPENDITURE_TYPE, ResponseUseCase } from "../../../models";
import { BankAccountModel } from "../../../models/bank-account-model";
import { useCoreStores } from "../../../stores";
import { useManagementExpenditureBillsContext } from "./management-expenditure-bills-context";

interface Iprop {
    children?: React.ReactNode;
}

export type CreateExpenditureBillContextType = {
    data: CreateExpenditureParamModel;
    setData: (data: CreateExpenditureParamModel) => void;
    onSelectRefenecSubject: (item: any) => void;
    onCreateExpenditureBill: () => Promise<ResponseUseCase<any>>;
    getSucgestionAllocationPlan: (order_id, amount) => Promise<SupportAllocation[]>;
    initBankAccounts: (receiver_id: number) => void;
    bankAccount: AccountBankingContactModel[];
    clearData: () => void;
}

export const CreateExpenditureBillContext = createContext<CreateExpenditureBillContextType>(
    {
        setData: () => { },
        onSelectRefenecSubject: () => { },
        bankAccount: [],
        data: new CreateExpenditureParamModel(),
        initBankAccounts: (receiver_id: number) => { },
        getSucgestionAllocationPlan: (order_id) => new Promise(() => { }),
        onCreateExpenditureBill: () => new Promise(() => { }),
        clearData: () => { throw "" },
    }
)

export function useCreateExpenditureBillsContext(): CreateExpenditureBillContextType {
    return useContext(CreateExpenditureBillContext)
}

export const CreateExpenditureBillProvider = observer(({ children }: Iprop) => {
    const zoomUsValue = useProviderCreateExpenditureBillContext()

    return <CreateExpenditureBillContext.Provider value={zoomUsValue}>{children}</CreateExpenditureBillContext.Provider>
})

const useProviderCreateExpenditureBillContext = (): CreateExpenditureBillContextType => {
    let [data, setData] = useState<CreateExpenditureParamModel>(new CreateExpenditureParamModel())
    const [bankAccount, setBankAccount] = useState<AccountBankingContactModel[]>([])
    const { isCreateOrUpdate, setCreateOrUpdate, setActiveOpenScreen, itemUpdate } = useManagementExpenditureBillsContext()
    const { sessionStore } = useCoreStores()

    const clearData = () => {
        setCreateOrUpdate(undefined)
        setActiveOpenScreen(undefined)
        let newData = new CreateExpenditureParamModel();
        newData.receiverInformation = new RecieverInformation()
        newData.receiverInformation.address = new AddressModel()
        setData(newData);
    }

    const mappingToBankModel = (item: BankAccountModel) => {
        let newData = new BanksModel()
        newData.id = item.bank_id as number
        newData.name = item.bank_name
        newData.code = item.bank_code
        newData.bin = item.bank_bin
        newData.shortName = item.bank_short_name
        newData.logo = item.bank_logo
        data.bank_select = newData
    }



    const initBankAccounts = async (receiver_id) => {
        BankAccountAPI.listBankAccount({
            page: 1,
            page_size: 100,
            object_id: receiver_id
        }).then((res) => {
            if (res.Status) {
                if (res.Data.data.length == 0) {
                    data.bank_infor_dto = new AccountTransferMoneyModel()
                    data.bank_select = undefined
                    return
                }
                setBankAccount(res.Data.data)
                let defautlBankAccount: BankAccountModel = res.Data.data.find(el => el.is_default == 1) // 1 is default
                if (defautlBankAccount) {
                    mappingToBankModel(defautlBankAccount)
                    data.bank_infor_dto = new AccountTransferMoneyModel()
                    data.bank_infor_dto.vietqr_bank_id = defautlBankAccount.bank_id as number
                    data.bank_infor_dto.id = defautlBankAccount.id as number
                    data.bank_infor_dto.number = defautlBankAccount.account_number
                    data.bank_infor_dto.owner = defautlBankAccount.account_name
                    data.bank_infor_dto.bank_bin = defautlBankAccount.bank_bin
                    data.bank_infor_dto.bank_name = defautlBankAccount.bank_name
                    data.bank_infor_dto.bank_logo = defautlBankAccount.bank_logo
                    data.bank_infor_dto.account_type_id = defautlBankAccount.account_type
                    data.bank_infor_dto.account_type_name = defautlBankAccount.account_type == BANK_ACCOUNT_TYPE.PERSONAL ? "Cá nhân" : "Công ty"
                } else {
                    let theFirstAccount = res.Data.data[0]
                    mappingToBankModel(theFirstAccount)

                    data.bank_infor_dto = new AccountTransferMoneyModel()
                    data.bank_infor_dto.id = theFirstAccount.id as number
                    data.bank_infor_dto.vietqr_bank_id = theFirstAccount.bank_id as number
                    data.bank_infor_dto.number = theFirstAccount.account_number
                    data.bank_infor_dto.owner = theFirstAccount.account_name
                    data.bank_infor_dto.bank_bin = theFirstAccount.bank_bin
                    data.bank_infor_dto.bank_name = theFirstAccount.bank_name
                    data.bank_infor_dto.bank_logo = theFirstAccount.bank_logo
                    data.bank_infor_dto.account_type_id = theFirstAccount.account_type
                    data.bank_infor_dto.account_type_name = theFirstAccount.account_type == BANK_ACCOUNT_TYPE.PERSONAL ? "Cá nhân" : "Công ty"
                }
            }
        })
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

    const onCreateExpenditureBill = async (): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }

        let params: any = {
            "payment_method_id": data.payment_method_id,
            "money_account_id": data.money_account_id,
            "expense_type": data.referenceSubjectTypeToBIll, // 1: order, 2: contract, 3: khác
            "amount": data.expect_bill_amount,// Tổng tiền phiếu chi
            "accounts_receipt": data.expect_bill_amount,// Thực chi kế toán
            "payment_at": moment(data.payment_date).format("YYYY-MM-DD"), // Ngày chi
            "descriptions": data.receiverInformation?.reason_for_payment, // Nội dung
            "receiver_type": data.receiverInformation?.receiver_type,  // 1: Nhân viên, 2 contact, 3 khách hàng, 4 doanh nghiệp, 5 khác
            "receiver_id": data.receiverInformation?.receiver_id, // ID người nhận
            "receiver_name": data.receiverInformation?.receiver_name, // Người nộp
            "receiver_address": data.receiverInformation?.address.address, // Địa chỉ
            "bank_id": data.bank_infor_dto?.vietqr_bank_id,
            "bank_account_number": data.bank_infor_dto?.number,
            "bank_account_name": data.bank_infor_dto?.owner,
            "bank_info": data.bank_infor_dto,
            "receiver_information": {
                "user_id": sessionStore.profile?.id,
                "user_name": sessionStore.profile?.fullname,
                "receiver_id": data.receiverInformation?.receiver_id, // ID người nhận
                "receiver_name": data.receiverInformation?.receiver_name, // Người nộp
                "receiver_phone_number": data.receiverInformation?.phoneNumber,  // 1: Nhân viên, 2 contact, 3 khách hàng, 4 doanh nghiệp, 5 khác
            },
            "status": ExpenditureType.EXPENSE_SHEET_WATTING_HANDLE,
            "json_detail": {
                "order_id": null,
                "contract_id": null,
            },
            "province": data.receiverInformation?.address.province,
            "province_gso_id": data.receiverInformation?.address.province_gso_id,
            "district": data.receiverInformation?.address.district,
            "district_gso_id": data.receiverInformation?.address.district_gso_id,
            "ward": data.receiverInformation?.address.ward,
            "ward_gso_id": data.receiverInformation?.address.ward_gso_id,
            "is_allocation": data.is_allocation ? 1 : 0, //1: có phân bổ, 0: chưa phân bổ
            "allocation": []
        }

        if (data.referenceSubjectTypeToBIll == REFFERENCE_EXPENDITURE_TYPE.ORDER) {
            params.json_detail = {
                "order_id": data.orderSelect?.id,
                "contract_id": null,
            }
        }
        if (data.referenceSubjectTypeToBIll == REFFERENCE_EXPENDITURE_TYPE.CONTRACT) {
            params.json_detail = {
                "order_id": null,
                "contract_id": data.contractSelect?.id,
            }
        }

        if (data.referenceSubjectTypeToBIll == REFFERENCE_EXPENDITURE_TYPE.OTHER) {
            params.json_detail = {
                "order_id": null,
                "contract_id": null,
            }
        }

        if (data.referenceSubjectTypeToBIll == REFFERENCE_EXPENDITURE_TYPE.ORDER || data.referenceSubjectTypeToBIll == REFFERENCE_EXPENDITURE_TYPE.OTHER) {
            params.allocation = [
                {
                    "order_id": data.orderSelect?.id,
                    "amount": data.expect_bill_amount,
                    "contract_id": null,
                    "category": data.category?.map(el => {
                        return {
                            "content": el.name,
                            "amount": el.amount,
                            "income_expenses_category_id": el.id
                        }
                    })
                }
            ]
        }
        if (data.referenceSubjectTypeToBIll == REFFERENCE_EXPENDITURE_TYPE.CONTRACT) {
            params.allocation = data.category?.map(el => {
                return {
                    "order_id": el.orderSelect?.id,
                    "amount": el.amount,
                    "contract_id": data.contractSelect?.id,
                    "category": el.subCategory?.map(sub => {
                        return {
                            "content": sub.name,
                            "amount": sub.amount,
                            "income_expenses_category_id": sub.id
                        }
                    })
                }
            }
            )
        }

        let resApi = await AccountingAPI.createExpenseSheet(params)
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
        // data!.receiverInformation!.address = item.shipping_address ? item.shipping_address : new AddressModel()
        // data!.receiverInformation!.receiver_name = item.buyer_name ? item.buyer_name : ""
        data!.receiverInformation!.reason_for_payment = "Thanh toán cho đơn hàng" + " " + item.code
        data.orderSelect = newOrderSelect
        data.payment_date = moment()
    }

    const mappingContractToReferenceSubject = (item: ContractsModel) => {
        let newContractSelect = Object.assign(new ExpenditureBillReferenceByContract(), item)
        // data!.receiverInformation!.address = item?.shipping_vendors?.shipping_address ? item?.shipping_vendors?.shipping_address : new AddressModel()
        // data!.receiverInformation!.receiver_name = item.contract_customer_serialized_data?.customer_name ? item.contract_customer_serialized_data.customer_name : ""
        data!.receiverInformation!.reason_for_payment = "Thanh toán cho hợp đồng" + " " + item.contract_number
        data.contractSelect = newContractSelect
        data.payment_date = moment()
    }

    const mappingOtherToReferenceSubject = (item: any) => {
        // data.receiverInformation = new RecieverInformation()
        data.payment_date = moment()
    }

    const onSelectRefenecSubject = (item: any) => {
        try {
            if (data.referenceSubjectTypeToBIll == REFFERENCE_EXPENDITURE_TYPE.ORDER) {
                mappingOrderToReferenceSubject(item)
            }
            if (data.referenceSubjectTypeToBIll == REFFERENCE_EXPENDITURE_TYPE.CONTRACT) {
                mappingContractToReferenceSubject(item)
            }
            if (data.referenceSubjectTypeToBIll == REFFERENCE_EXPENDITURE_TYPE.OTHER) {
                mappingOtherToReferenceSubject(item)
            }
        }
        catch (e) {
            console.warn(e);
        }
    }

    return {
        setData,
        bankAccount,
        initBankAccounts: initBankAccounts,
        getSucgestionAllocationPlan: getSucgestionAllocationPlan,
        onSelectRefenecSubject: onSelectRefenecSubject,
        data: data,
        onCreateExpenditureBill: onCreateExpenditureBill,
        clearData: clearData,
    }
}






