import { observer } from "mobx-react";
import { createContext, useContext, useEffect, useState } from "react";
import { AccountingAPI, BankAccountAPI, ContactAPI, CreatePaymentOrderModel, CustomerAPI, ProductAPI } from "../../../based/servers";
import { AccountBankingContactModel, AddressModel, ContactModel, CustomerModel, IUser, PAYMENT_ORDER_APPROVE_STATUS, PAYMENT_ORDER_RECEIVER_TYPE, PaymentMethodInPaymenOrderType, PaymentOrderModel, ResponseUseCase, VendorDetailModel } from "../../../models";
import { BankAccountModel } from "../../../models/bank-account-model";
import { useCoreStores } from "../../../stores";
import { useManagementPaymentOrdersContext } from "./management-payment-orrder-screen-context";

interface Iprop {
    children?: React.ReactNode;
}

export type CreatePaymentOrderBillContextType = {
    data: CreatePaymentOrderModel;
    removeApprover: (approver: IUser) => void;
    onUpdateData: (action: "next" | "save") => Promise<ResponseUseCase<any>>;
    onCreateData: (action: "next" | "save") => Promise<ResponseUseCase<any>>;
    clearData: () => void;
    initData: () => void;
    getDetailBankAccount: (id: number) => void;
    initBankAccounts: (receiver_id: number) => void;
    resendApproveRequest: (approver_id: number) => Promise<ResponseUseCase<any>>;
    rejectBill: () => Promise<ResponseUseCase<any>>;
    uploadDocuments: () => Promise<ResponseUseCase<any>>;
    editNameDocument: () => Promise<ResponseUseCase<any>>;
    deleteFileDocument: () => Promise<ResponseUseCase<any>>;
    bankAccount: AccountBankingContactModel[];
}



export const CreatePaymentOrderBillContext = createContext<CreatePaymentOrderBillContextType>(
    {
        data: new CreatePaymentOrderModel(),
        removeApprover: (approver: IUser) => { },
        onUpdateData: () => new Promise(() => { }),
        onCreateData: (action: "next" | "save") => new Promise(() => { }),
        clearData: () => { throw "" },
        initData: () => { throw "" },
        getDetailBankAccount: (id: number) => { },
        resendApproveRequest: (approver_id: number) => new Promise(() => { }),
        initBankAccounts: (id: number) => { },
        rejectBill: () => new Promise(() => { }),
        uploadDocuments: () => new Promise(() => { }),
        editNameDocument: () => new Promise(() => { }),
        deleteFileDocument: () => new Promise(() => { }),
        bankAccount: []
    }

)


export function useCreatePaymentOrderBillContext(): CreatePaymentOrderBillContextType {
    return useContext(CreatePaymentOrderBillContext)
}


export const CreatePaymentOrderBillProvider = observer(({ children }: Iprop) => {
    const zoomUsValue = useProviderCreatePaymentOrderBillContext()

    return <CreatePaymentOrderBillContext.Provider value={zoomUsValue}>{children}</CreatePaymentOrderBillContext.Provider>
})

const useProviderCreatePaymentOrderBillContext = (): CreatePaymentOrderBillContextType => {
    let [data, setData] = useState<CreatePaymentOrderModel>(new CreatePaymentOrderModel())
    const { isCreateOrUpdate, setCreateOrUpdate, itemUpdate, setItemUpdate } = useManagementPaymentOrdersContext()
    const { sessionStore, cacheStore } = useCoreStores();
    const [bankAccount, setBankAccount] = useState<AccountBankingContactModel[]>([])
    const [resDetail, setResDetail] = useState<PaymentOrderModel | undefined>(new PaymentOrderModel())

    useEffect(() => {
        if (isCreateOrUpdate && itemUpdate) {
            data.id = itemUpdate.id!;
            initData();
        }
    }, [itemUpdate])

    useEffect(() => {
        data.created_by = {
            id: sessionStore.profile?.id,
            fullname: sessionStore.profile?.fullname,
        }
        data.requirer = data.created_by
        // initMoneyAccount();
    }, [isCreateOrUpdate])

    const getDetailBankAccount = async (id) => {
        await BankAccountAPI.deleteBankAccount(id).then((res) => {
            if (res.Status) {
                data.bankAccountSelect = res.Data.data;
            }
        })
    }

    const initBankAccounts = async (receiver_id) => {
        BankAccountAPI.listBankAccount({
            page: 1,
            page_size: 100,
            object_id: receiver_id
        }).then((res) => {
            if (res.Status) {
                setBankAccount(res.Data.data)
                let defautlBankAccount = res.Data.data.find(el => el.is_default == 1) // 1 is default
                if (defautlBankAccount) {
                    data.bankAccountSelect = defautlBankAccount;
                } else {
                    data.bankAccountSelect = res.Data.data.length > 0 ? res.Data.data[0] : [];
                }
            }
        })
    }

    const getDetailExpenseBill = async (id) => {
        if (!id) return
        let res = await AccountingAPI.detailExpenseSheet(id);
        if (res.Status) {
            data.detailExpenseBill = res.Data.data;
        }
        return undefined;
    }

    const initData = async () => {
        try {
            let resDetail = await getDetailPayemntOrder(data.id);
            if (resDetail) {
                setResDetail(resDetail)
                data.id = resDetail?.id;
                data.code = resDetail?.code;
                data.content = resDetail?.content;
                data.status = resDetail?.status;
                data.department = resDetail?.department;
                data.money_amount = resDetail?.amount;
                data.created_at = resDetail?.created_at;
                data.documents = resDetail?.attachments;
                data.requirer = {
                    id: resDetail.requested_by_id,
                    fullname: resDetail.requested_by_name,
                };
                data.approvers = resDetail?.approvals;
                data.created_by = {
                    id: resDetail.created_by_id,
                    fullname: resDetail.created_by_name,
                };
                data.spendingPlanSelect = resDetail?.expense_plan
                data.expenseSheet = resDetail?.expense_sheet
                data.approvable = resDetail?.approvable
                data.payment_method_type = resDetail?.type;
                data.receiver_bank_account = resDetail?.receiver_bank_account;
                data.receiver_info = resDetail?.receiver_info;
                data.isCheckSpendingPlan = resDetail?.expense_plan ? true : false;

                if (resDetail.status == PAYMENT_ORDER_APPROVE_STATUS.NEW) data.step = 1;
                if (resDetail.status == PAYMENT_ORDER_APPROVE_STATUS.APPROVED) data.step = 2;
                if (resDetail.status == PAYMENT_ORDER_APPROVE_STATUS.REJECT) data.step = 2;
                if (resDetail.status == PAYMENT_ORDER_APPROVE_STATUS.WATTING_APPROVE) data.step = 2;
                if (resDetail.status == PAYMENT_ORDER_APPROVE_STATUS.EXPENSE) data.step = 3;
                if (resDetail.status == PAYMENT_ORDER_APPROVE_STATUS.PAID) data.step = 4;
                if (resDetail.status == PAYMENT_ORDER_APPROVE_STATUS.CANCEL) data.step = 4;
                data.receiverInformation.receiver_id = resDetail?.receiver_info?.id
                data.receiverInformation.receiver_name = resDetail?.receiver_info?.name
                data.receiverInformation.phoneNumber = resDetail?.receiver_info?.phone_number

                if (resDetail.receiver_bank_account) {
                    data.bankAccountSelect = Object.assign(new BankAccountModel(), resDetail?.receiver_bank_account)
                    data.bankAccountSelect!.account_number = resDetail.receiver_bank_account?.number
                    data.bankAccountSelect!.account_name = resDetail.receiver_bank_account?.owner
                }

                if (data.expenseSheet && data.expenseSheet.id) {
                    await getDetailExpenseBill(data.expenseSheet.id)
                }

                if (resDetail.receiver_type) {
                    data.receiverInformation.payment_order_receipt_type = resDetail.receiver_type
                    if (resDetail.receiver_type == PAYMENT_ORDER_RECEIVER_TYPE.RECEIVER_TYPE_USER) {
                        data.receiverInformation.address = await getDetailUser(resDetail?.receiver_info.id)
                        initBankAccounts(resDetail?.receiver_info.id)
                    }
                    if (resDetail.receiver_type == PAYMENT_ORDER_RECEIVER_TYPE.RECEIVER_TYPE_CUSTOMER) {
                        data.receiverInformation.address = await getDetailCustomer(resDetail?.receiver_info.id)
                        initBankAccounts(resDetail?.receiver_info.id)
                    }
                    if (resDetail.receiver_type == PAYMENT_ORDER_RECEIVER_TYPE.RECEIVER_TYPE_LEAD) {
                        data.receiverInformation.address = await getDetailContact(resDetail?.receiver_info.id)
                        initBankAccounts(resDetail?.receiver_info.id)
                    }
                    if (resDetail.receiver_type == PAYMENT_ORDER_RECEIVER_TYPE.RECEIVER_TYPE_VENDOR) {
                        data.receiverInformation.address = await getDeatailVendor(resDetail?.receiver_info.id)
                        initBankAccounts(resDetail?.receiver_info.id)
                    }
                }
            }
        } catch (error) {
            console.log(error, "error")
        }

    }

    const clearData = () => {
        setItemUpdate(undefined)
        setCreateOrUpdate(undefined)
        let newData = new CreatePaymentOrderModel();
        setData(newData)
    }

    const onNextStep = async (action: "save" | "next") => {
        let res = await onUpdateData(action);
        await initData();
        return res;
    }

    const getDeatailVendor = async (id) => {
        let address = new AddressModel();
        let res = await ProductAPI.getVendorDetail(id);
        if (res.Status) {
            let vendor = res.Data.data as VendorDetailModel;
            address.address = vendor.address;
            address.province = vendor.province;
            address.district = vendor.district;
            address.ward = vendor.ward;
            address.province_gso_id = vendor.province_gso_id?.toString();
            address.district_gso_id = vendor.district_gso_id?.toString();
            address.ward_gso_id = vendor.ward_gso_id?.toString();
        }
        return address;
    }

    const getDetailContact = async (id) => {
        let address = new AddressModel();
        let res = await ContactAPI.detailContact(id);
        if (res.Status) {
            let contact = res.Data.data as ContactModel;
            address = contact.default_address ? contact.default_address : new AddressModel();
        }
        return address;
    }

    const getDetailCustomer = async (id) => {
        let address = new AddressModel();
        let res = await CustomerAPI.detailCustomer(id);
        if (res.Status) {
            let custoemr = res.Data.data as CustomerModel;
            address = custoemr.default_address ? custoemr.default_address : new AddressModel();
        }
        return address;
    }

    const getDetailUser = async (id) => {
        let inForCompany = cacheStore.infoCompany
        let address = new AddressModel();
        address.address = inForCompany.address;
        address.province = inForCompany.province;
        address.district = inForCompany.district;
        address.ward = inForCompany.ward;
        address.province_gso_id = inForCompany.province_gso_id?.toString();
        address.district_gso_id = inForCompany.district_gso_id?.toString();
        address.ward_gso_id = inForCompany.ward_gso_id?.toString();
        return address;
    }


    const onCreateData = async (action: "save" | "next"): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }
        let params = {
            "type": data.payment_method_type,
            "amount": data.money_amount,
            "requested_by_id": data.requirer?.id,
            "requested_by_name": data.requirer?.fullname,
            "content": data.content,
            "department": data.department,
            "receiver_type": data.receiverInformation.payment_order_receipt_type,
            "expense_plan_id": data.isCheckSpendingPlan ? data.spendingPlanSelect?.id : null,
            "receiver_bank_account": data.payment_method_type == PaymentMethodInPaymenOrderType.TYPE_BANK_TRANSFER ? {
                "id": data.bankAccountSelect?.id,
                "number": data.bankAccountSelect?.account_number,
                "owner": data.bankAccountSelect?.account_name,
                "bank_name": data.bankAccountSelect?.bank_name,
                "bank_bin": data.bankAccountSelect?.bank_bin,
                "bank_logo": data.bankAccountSelect?.bank_logo,
                "account_type_id": data.bankAccountSelect?.account_type,
                "account_type_name": data.bankAccountSelect?.account_type == 1 ? "Cá nhân" : "Công ty",
            } : null,
            "receiver_id": data.receiverInformation.receiver_id,
            "receiver_info": {
                "id": data.receiverInformation.receiver_id,
                "name": data.receiverInformation.receiver_name,
                "phone_number": data.receiverInformation.phoneNumber,
                "province": data.receiverInformation.address?.province,
                "province_gso_id": data.receiverInformation.address?.province_gso_id,
                "district": data.receiverInformation.address?.district,
                "district_gso_id": data.receiverInformation.address?.district_gso_id,
                "ward": data.receiverInformation.address?.ward,
                "ward_gso_id": data.receiverInformation.address?.ward_gso_id,
                "address": data.receiverInformation.address?.address,
            },

            "approvals": data.approvers.map(x => {
                return {
                    "id": x.id,
                    "fullname": x.fullname,
                    "phone_number": x.phone_number
                }
            })
        }

        let resApi = await AccountingAPI.createNewPaymentOrder(params);
        if (resApi.Status) {
            res.status = true;
            res.message = resApi.Message;
            data.id = resApi.Data.data.id;

            if (action == "next") {
                onNextStep(action)
            }
            return res;
        }
        return res;
    }

    const onUpdateData = async (action: "save" | "next"): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        };

        let params: any = {
            "type": data.payment_method_type,
            "amount": data.money_amount,
            "requested_by_id": data.requirer?.id,
            "requested_by_name": data.requirer?.fullname,
            "content": data.content,
            "department": data.department,
            "receiver_type": data.receiverInformation.payment_order_receipt_type,
            "expense_plan_id": data.isCheckSpendingPlan ? data.spendingPlanSelect?.id : null,
            "receiver_bank_account": data.payment_method_type == PaymentMethodInPaymenOrderType.TYPE_BANK_TRANSFER ? {
                "id": data.bankAccountSelect?.id,
                "number": data.bankAccountSelect?.account_number,
                "owner": data.bankAccountSelect?.account_name,
                "bank_name": data.bankAccountSelect?.bank_name,
                "bank_bin": data.bankAccountSelect?.bank_bin,
                "bank_logo": data.bankAccountSelect?.bank_logo,
                "account_type_id": data.bankAccountSelect?.account_type,
                "account_type_name": data.bankAccountSelect?.account_type == 1 ? "Cá nhân" : "Công ty",
            } : null,
            "receiver_id": data.receiverInformation.receiver_id,
            "receiver_info": {
                "id": data.receiverInformation.receiver_id,
                "name": data.receiverInformation.receiver_name,
                "phone_number": data.receiverInformation.phoneNumber,
                "province": data.receiverInformation.address?.province,
                "province_gso_id": data.receiverInformation.address?.province_gso_id,
                "district": data.receiverInformation.address?.district,
                "district_gso_id": data.receiverInformation.address?.district_gso_id,
                "ward": data.receiverInformation.address?.ward,
                "ward_gso_id": data.receiverInformation.address?.ward_gso_id,
                "address": data.receiverInformation.address?.address,
            },

            "approvals": data.approvers.map(x => {
                return {
                    "id": x.id,
                    "fullname": x.fullname,
                    "phone_number": x.phone_number
                }
            })
        }

        switch (data.step) {
            case 1:
                params.status = action === "save"
                    ? PAYMENT_ORDER_APPROVE_STATUS.NEW
                    : PAYMENT_ORDER_APPROVE_STATUS.WATTING_APPROVE;
                break;
            case 2:
                params.status = action === "save"
                    ? PAYMENT_ORDER_APPROVE_STATUS.WATTING_APPROVE
                    : PAYMENT_ORDER_APPROVE_STATUS.EXPENSE;
                break;
            case 3:
                params.status = action === "save"
                    ? PAYMENT_ORDER_APPROVE_STATUS.EXPENSE
                    : PAYMENT_ORDER_APPROVE_STATUS.PAID;
                break;
            case 4:
                params.status = PAYMENT_ORDER_APPROVE_STATUS.PAID;
                break;
            default:
                throw new Error("Invalid step");
        }

        let resApi = await AccountingAPI.updatePaymentOrder(data.id, params);
        if (resApi.Status) {
            res.status = true;
            res.message = resApi.Message;
            if (action == "next") {
                data.step += 1
                initData()
            }
        }

        return res;
    }

    const rejectBill = async (): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }
        let resApi = await AccountingAPI.onCancelPaymentOrder(data!.id,);
        if (resApi.Status) {
            res.status = true;
        }
        return res;
    }

    const resendApproveRequest = async (approver_id: number): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }
        let param = {
            "user_id": approver_id
        }

        let resApi = await AccountingAPI.resendPaymentRequest(data!.id, param);
        if (resApi.Status) {
            res.status = true;
            res.message = resApi.Message;
            initData()
        }
        return res;
    }

    const getDetailPayemntOrder = async (id) => {
        let res = await AccountingAPI.detailPaymentOrder(id);
        if (res.Status) {
            return res.Data.data;
        }
        return undefined;
    }

    const uploadDocuments = async (): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }

        if (data) {
            var formdata = new FormData();

            data.file_documents?.map(x => {
                let item = new File([x], x?.name!, {
                    type: x!.type,
                });
                formdata.append("files[]", item);
                formdata.append("type", "1");
            })
            // uploadDocumentsPaymentOrder
            // updateNameDocumentsPaymentOrder
            // deleteFileDocumentsPaymentOrder
            let resApi = await AccountingAPI.uploadDocumentsPaymentOrder(data.id, formdata);
            if (resApi.Status) {
                let detail = await getDetailPayemntOrder(data.id);
                if (detail) {
                    data.documents = detail.attachments;
                }
                data.file_documents = [];
                res.status = true;
                res.message = resApi.Message;
                return res;
            }
            res.message = resApi.Message;
            return res;
        }

        return res;
    }

    const editNameDocument = async (): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }
        let param = {
            filename: data!.edit_document?.filename
        }

        if (data) {
            let resApi = await AccountingAPI.updateNameDocumentsPaymentOrder(data.id, data!.edit_document!.id, param);
            if (resApi.Status) {
                initData()
                res.status = true;
                res.message = resApi.Message;
                return res;
            }
            res.message = resApi.Message;
            return res;
        }

        return res;
    }

    const deleteFileDocument = async (): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }
        let param;
        data?.documents_selected?.map(x => {
            if (!param) {
                return param = x.id;
            } else {
                return param = `${param}, ${x.id}`;
            }
        })

        if (data) {
            let resApi = await AccountingAPI.deleteFileDocumentsPaymentOrder(data.id, param);
            if (resApi.Status) {
                initData()
                res.status = true;
                res.message = resApi.Message;
                return res;
            }
            res.message = resApi.Message;
            return res;
        }
        return res;
    }

    const removeApprover = (item) => {
        data.approvers = data.approvers.filter(el => el.id != item.id)
    }

    return {
        data: data,
        bankAccount,
        initBankAccounts,
        onCreateData: onCreateData,
        getDetailBankAccount,
        clearData: clearData,
        removeApprover,
        onUpdateData: onUpdateData,
        initData,
        resendApproveRequest,
        rejectBill,
        uploadDocuments: uploadDocuments,
        editNameDocument: editNameDocument,
        deleteFileDocument: deleteFileDocument,
    }
}






