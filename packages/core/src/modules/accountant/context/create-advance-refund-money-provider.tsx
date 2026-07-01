import { observer } from "mobx-react";
import moment from "moment";
import { createContext, useContext, useEffect, useState } from "react";
import { AccountingAPI } from "../../../based/servers";
import { AccountAdvanceMoneyModel, ADVANCE_REFUND_MONEY_RECEIVER_TYPE, ADVANCE_REFUND_MONEY_TYPE, ApprovalsAdvanceMoneyModel, CreateAdvanceRefundMoneyModel, DetailsAdvanceMoneyModel, IUser, ResponseUseCase } from "../../../models";
import { useCoreStores } from "../../../stores";
import { useManagementAdvanceMoneyContext } from "./management-advance-refund-money-provider";

interface Iprop {
    children?: React.ReactNode;
}

export type CreateAdvanceRefundMoneyContextType = {
    data: CreateAdvanceRefundMoneyModel;
    clearData: () => void;
    convertProponent: (item: IUser) => void;
    convertToApprovals: (item: IUser) => void;
    getDetailBankAccount: (id?: number, type?: ADVANCE_REFUND_MONEY_RECEIVER_TYPE) => Promise<any>;
    deleteApprovals: (id: number) => void;
    onCreateAdvanceRefundMoney: () => Promise<any>;
    onValidate: () => boolean;
    addItemDetail: () => void;
    deleteItemDetail: (index: number) => void;
    handleUpdateStatus: (id: number, status: number) => Promise<any>;
    resendRequest: (id: number, userId: number) => Promise<any>;
    handleCancelAdvanceRefundMoney: (id: number) => Promise<any>;
    handleUpdateAdvanceRefundMoney: () => Promise<any>;
    onRefundMoney: () => Promise<any>;
    getDetailBill: (id: number) => Promise<any>;
    onValidateIncomeSheetAdvance: () => boolean;
    uploadDocuments: () => Promise<ResponseUseCase<any>>;
    editNameDocument: () => Promise<ResponseUseCase<any>>;
    deleteFileDocument: () => Promise<ResponseUseCase<any>>;
}



export const CreateAdvanceRefundMoneyContext = createContext<CreateAdvanceRefundMoneyContextType>(
    {
        data: new CreateAdvanceRefundMoneyModel(),
        clearData: () => { },
        convertProponent: () => { },
        convertToApprovals: () => { },
        getDetailBankAccount: () => new Promise(() => { }),
        deleteApprovals: () => { },
        onCreateAdvanceRefundMoney: async () => { },
        onValidate: () => { return false },
        addItemDetail: () => { },
        deleteItemDetail: () => { },
        handleUpdateStatus: async () => {
            return {}
        },
        resendRequest: async () => {
            return {}
        },
        handleCancelAdvanceRefundMoney: async () => {
            return {}
        },
        handleUpdateAdvanceRefundMoney: async () => {
            return {}
        },
        onRefundMoney: async () => {
            return {}
        },
        getDetailBill: async () => {
            return {}
        },
        onValidateIncomeSheetAdvance: () => { return false },
        uploadDocuments: async () => {
            return new Promise(() => { })
        },
        editNameDocument: async () => {
            return new Promise(() => { })
        },
        deleteFileDocument: async () => {
            return new Promise(() => { })
        }
    }
)

export function useCreateAdvanceRefundMoneyContext(): CreateAdvanceRefundMoneyContextType {
    return useContext(CreateAdvanceRefundMoneyContext)
}


export const CreateAdvanceRefundMoneyProvider = observer(({ children }: Iprop) => {
    const zoomUsValue = useProviderCreateAdvanceRefundMoneyContext()

    return <CreateAdvanceRefundMoneyContext.Provider value={zoomUsValue}>{children}</CreateAdvanceRefundMoneyContext.Provider>
})

const useProviderCreateAdvanceRefundMoneyContext = (): CreateAdvanceRefundMoneyContextType => {
    const { itemUpdate, setItemUpdate, setStep, onRefresh, setCreateOrUpdate, isCreateOrUpdate } = useManagementAdvanceMoneyContext()
    let [data, setData] = useState<CreateAdvanceRefundMoneyModel>(new CreateAdvanceRefundMoneyModel())
    const { sessionStore } = useCoreStores()

    const initDataUpdate = () => {
        const newData = new CreateAdvanceRefundMoneyModel();
        if (itemUpdate) {
            Object.assign(data, { ...newData, ...itemUpdate })
        } else {
            Object.assign(data, { ...newData, created_at: moment().format("DD/MM/YYYY") })
        }
    }

    useEffect(() => {
        initDataUpdate()
    }, [itemUpdate])

    const clearData = () => {
        setItemUpdate(new CreateAdvanceRefundMoneyModel())
        setCreateOrUpdate(false)
        setStep(1)
        // initData()
    }

    const isDetailValidated = (details: DetailsAdvanceMoneyModel[]) => {
        let res = true
        details.forEach(element => {
            element.err_amount = undefined
            element.err_content = undefined
            element.err_price = undefined
            element.err_qty = undefined

            if (Number(element.amount) == 0) {
                element.err_amount = true
                res = false
            }
            if (!element.content) {
                element.err_content = true
                res = false
            }
            if (Number(element.price) == 0) {

                element.err_price = true
                res = false
            }
            if (Number(element.qty) == 0) {

                element.err_qty = true
                res = false
            }
        });
        return res
    }

    const onValidate = () => {
        let rs = true
        if (!data.requested_by_id) {
            data.err_request_by_user = "please_select_a_requester"
            rs = false
        } else {
            data.err_request_by_user = undefined;
        }
        if (!data.advances_date) {
            data.err_advance_date = "please_select_date"
            rs = false
        } else {
            data.err_advance_date = undefined;
        }
        if (!data.return_advances_due_date) {
            data.err_return_date = "please_select_date"
            rs = false
        } else {
            data.err_return_date = undefined;
        }
        if (!data.receiver_info) {
            data.err_receiver_user = "please_select_a_beneficiary"
            rs = false
        } else {
            data.err_receiver_user = undefined;
        }
        if (data.approvals?.length === 0 || !data.approvals) {
            data.err_approval_user = "please_select_an_approver"
            rs = false
        } else {
            data.err_approval_user = undefined;
        }
        if (!data.amount) {
            data.err_amount = "please_enter_the_amount"
            rs = false
        } else {
            data.err_amount = undefined;
        }
        if(data.details && data.details?.length > 0){
            let result = isDetailValidated(data.details)
            rs = result
        }
        return rs
    }

    const convertProponent = (item: IUser) => {
        data.requested_by_id = item.id
        data.requested_by_name = item.fullname
        data.department = item.department
    }
    const convertToApprovals = (item: IUser) => {
        const newData = new ApprovalsAdvanceMoneyModel();
        newData.id = item.id
        newData.avatar = item.avatar
        newData.avatar_image_id = item.avatar_image_id
        newData.fullname = item.fullname
        newData.phone_number = item.phone_number
        newData.position = item.position
        data!.approvals = [...(data.approvals || []), newData]
    }

    const addItemDetail = async () => {
        if (data?.item_detail?.content && data?.item_detail?.qty && data?.item_detail?.price && data?.item_detail?.amount) {
            data.details = [...(data.details || []), {
                content: data.item_detail.content,
                qty: data.item_detail.qty,
                price: data.item_detail.price,
                amount: data.item_detail.amount,
                note: data.item_detail.note
            }]
            data.item_detail = new DetailsAdvanceMoneyModel()
        }
    }

    const deleteItemDetail = (index: number) => {
        data.details = data.details?.filter((item, i) => i !== index)
    }

    const deleteApprovals = (id: number) => {
        data.approvals = data.approvals?.filter(item => item.id !== id)
    }

    const getDetailBankAccount = async (id, type) => {
        let resApi;
        if (type === ADVANCE_REFUND_MONEY_RECEIVER_TYPE.STAFF) {
            resApi = await AccountingAPI.getBankAccountUser(id)
        }
        if (type === ADVANCE_REFUND_MONEY_RECEIVER_TYPE.VENDOR) {
            resApi = await AccountingAPI.getBankAccountVendor(id)
        }
        if (resApi.Status) {
            if (resApi.Data.data.length > 0) {
                let accountDefault = resApi.Data.data[0]
                const newData = new AccountAdvanceMoneyModel()
                newData.id = accountDefault.id
                newData.bank_name = accountDefault.bank_name
                newData.bank_logo = accountDefault.bank_logo
                newData.bank_bin = accountDefault.bank_bin
                newData.account_type_id = accountDefault.account_type
                newData.account_type_name = accountDefault.object_type_label
                newData.number = accountDefault.account_number
                newData.owner = accountDefault.account_name
                data.receiver_bank_account = newData
            } else {
                data.receiver_bank_account = new AccountAdvanceMoneyModel()
            }
        }
    }

    const onCreateAdvanceRefundMoney = async () => {
        let rs = {
            status: false,
            message: "",
            data: {}
        }
        let params = {
            type: data.type,
            amount: data.amount,
            requested_by_id: data.requested_by_id,
            requested_by_name: data.requested_by_name,
            content: data.content,
            department: data.department,
            advances_date: moment(data.advances_date).format("YYYY-MM-DD"),
            return_advances_due_date: moment(data.return_advances_due_date).format("YYYY-MM-DD"),
            receiver_type: data.receiver_type,
            receiver_bank_account: undefined as any,
            receiver_info: data.receiver_info,
            approvals: data.approvals?.map(item => {
                return {
                    id: item.id,
                    fullname: item.fullname,
                    phone_number: item.phone_number,
                    // avatar_image_id: item.avatar_image_id,
                    // avatar: item.avatar,
                    // position: item.position
                }
            }),
            details: [] as any,
            created_by_id: sessionStore?.profile?.id,
            created_by_name: sessionStore?.profile?.fullname,
            created_at: data.created_at
        }
        if(data.details && data.details?.length > 0) {
            params.details = data.details
        }

        if(data.type === ADVANCE_REFUND_MONEY_TYPE.BANK_TRANSFER) {
            params.receiver_bank_account = {
                id: data.receiver_bank_account?.id,
                bank_name: data.receiver_bank_account?.bank_name,
                bank_logo: data.receiver_bank_account?.bank_logo,
                bank_bin: data.receiver_bank_account?.bank_bin,
                account_type_id: data.receiver_bank_account?.account_type_id,
                account_type_name: data.receiver_bank_account?.account_type_name,
                number: data.receiver_bank_account?.number,
                owner: data.receiver_bank_account?.owner
            }
        }

        await AccountingAPI.createAdvanceRefundMoney(params).then((res) => {
            if (res.Status) {
                rs.status = true
                rs.data = res.Data
                rs.message = res.Message
            } else {
                rs.status = false
                rs.data = res.Data
                rs.message = res.Message
            }
        })
        return rs;
    }

    const handleUpdateStatus = async (id: number, status: number) => {
        let rs = {
            status: false,
            message: "",
            data: {}
        }
        let params = {
            status: status
        }

        await AccountingAPI.updateAdvanceRefundMoney(id, params).then((res) => {
            if (res.Status) {
                rs.status = true
                rs.data = res.Data
                rs.message = res.Message
            } else {
                rs.status = false
                rs.data = res.Data
                rs.message = res.Message
            }
        })

        return rs;

    }

    const resendRequest = async (id: number, userId: number) => {
        let rs = {
            status: false,
            message: "",
            data: {}
        }
        let params = {
            user_id: userId
        }

        await AccountingAPI.approvalsRequestAdvanceRefundMoney(id, params).then(async (res) => {
            console.log(res)
            if (res.Status) {
                rs.status = true
                rs.data = res.Data
                rs.message = res.Message
                const resDetail = await AccountingAPI.detailAdvanceRefundMoney(id)
                if (resDetail?.Status) {
                    setItemUpdate(resDetail?.Data.data)
                }
                // clearData()
                onRefresh()
            } else {
                rs.status = false
                rs.data = res.Data
                rs.message = res.Message
            }
        })

        return rs
    }

    const getDetailAđvanceRefundMoney = async (id: number) => {
        let rs: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }
        let resApi =  await AccountingAPI.detailAdvanceRefundMoney(id)
        if (resApi.Status) {
            rs.status = true
            rs.data = resApi.Data.data
            rs.message = resApi.Message
        } else {
            rs.status = false
            rs.data = resApi.Data.data
            rs.message = resApi.Message
        }

        return rs
    }

    const handleCancelAdvanceRefundMoney = async (id: number) => {
        let rs = {
            status: false,
            message: "",
            data: {}
        }
        let params = {

        }
        await AccountingAPI.cancalAdvanceRefundMoney(id, params).then((res) => {
            if (res.Status) {
                rs.status = true
                rs.data = res.Data
                rs.message = res.Message
            } else {
                rs.status = false
                rs.data = res.Data
                rs.message = res.Message
            }
        })
        return rs
    }

    const handleUpdateAdvanceRefundMoney = async () => {
        let rs = {
            status: false,
            message: "",
            data: {}
        }
        // let params = {
        //     id: data.id,
        //     status: data.status,
        //     type: data.type,
        //     amount: data.amount,
        //     requested_by_id: data.requested_by_id,
        //     requested_by_name: data.requested_by_name,
        //     content: data.content,
        //     department: data.department,
        //     advances_date: data.advances_date,
        //     return_advances_due_date: data.return_advances_due_date,
        //     receiver_type: data.receiver_type,
        //     receiver_bank_account: {
        //         id: data.receiver_bank_account?.id,
        //         bank_name: data.receiver_bank_account?.bank_name,
        //         bank_logo: data.receiver_bank_account?.bank_logo,
        //         bank_bin: data.receiver_bank_account?.bank_bin,
        //         account_type_id: data.receiver_bank_account?.account_type_id,
        //         account_type_name: data.receiver_bank_account?.account_type_name,
        //         number: data.receiver_bank_account?.number,
        //         owner: data.receiver_bank_account?.owner
        //     },
        //     receiver_info: data.receiver_info,
        //     approvals: data.approvals?.map(item => {
        //         return {
        //             id: item.id,
        //             fullname: item.fullname,
        //             phone_number: item.phone_number,
        //         }
        //     }),
        //     details: data.details,
        //     created_by_id: sessionStore?.profile?.id,
        //     created_by_name: sessionStore?.profile?.fullname,
        //     created_at: data.created_at,
        //     approvable: data.approvable
        // }


        await AccountingAPI.updateAdvanceRefundMoney(data?.id, data).then((res) => {
            if (res.Status) {
                rs.status = true
                rs.data = res.Data
                rs.message = res.Message
            } else {
                rs.status = false
                rs.data = res.Data
                rs.message = res.Message
            }
        })
        return rs
    }

    const onValidateIncomeSheetAdvance = () => {
        data.income_sheet_advance.err_payer_name = undefined
        data.income_sheet_advance.err_payer_address = undefined
        data.income_sheet_advance.err_province = undefined
        data.income_sheet_advance.err_payment_method = undefined

        let rs = true
        if (!data?.receiver_info?.name) {
            data.income_sheet_advance.err_payer_name = "please_enter_submitter_name";
            rs = false
        }
        if (!data?.receiver_info?.address) {
            data.income_sheet_advance.err_payer_address = "please_enter_the_address"
            rs = false
        }
        if (!data?.receiver_info?.province) {
            data.income_sheet_advance.err_province = "please_select_address"
            rs = false
        }
        if (!data?.income_sheet_advance.payment_method_id) {
            data.income_sheet_advance.err_payment_method = "please_select_payment_method";
            rs = false
        }
        return rs
    }

    const onRefundMoney = async () => {
        console.log("DATA", data)
        console.log("itemUpdate", itemUpdate)
        const params = {
            payer_name: data?.receiver_info?.name,
            payer_address: data?.receiver_info?.address,
            province: data?.receiver_info?.province,
            province_gso_id: data?.receiver_info?.province_gso_id,
            district: data?.receiver_info?.district,
            district_gso_id: data?.receiver_info?.district_gso_id,
            ward: data?.receiver_info?.ward,
            ward_gso_id: data?.receiver_info?.ward_gso_id,
            payment_method_id: data?.income_sheet_advance?.payment_method_id,
            money_account_id: data?.income_sheet_advance?.money_account_id,
            amount: data?.amount,
        }

        let rs = {
            status: false,
            message: "",
            data: {}
        }

        await AccountingAPI.createRefundMoney(data?.id, params).then((res) => {
            if (res.Status) {
                rs.status = true
                rs.data = res.Data.data
                rs.message = res.Message
            } else {
                rs.status = false
                rs.message = res.Message
            }
        })
        return rs
    }

    const getDetailBill = async (id) => {
        let res = await AccountingAPI.detailBill(id);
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

        var formdata = new FormData();

        data.file_documents?.map(x => {
            let item = new File([x], x?.name!, {
                type: x!.type,
            });
            formdata.append("files[]", item);
        })

        let resApi = await AccountingAPI.uploadDocumentsFileAđvanceBill(data.id, formdata);
        if (resApi.Status) {
            let detail = await getDetailAđvanceRefundMoney(data.id!);
            if (detail) {
                data.attachments = detail?.data?.attachments || [];
            }
            data.file_documents = []
            res.status = true;
            res.message = resApi.Message
            return res;
        }
        res.message = resApi.Message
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
        let resApi = await AccountingAPI.updateNameDocumentsFileAđvanceBill(data.id, data!.edit_document!.id, param);
        if (resApi.Status) {
            let detail = await getDetailAđvanceRefundMoney(data.id!);
            if (detail) {
                data.attachments = detail?.data?.attachments || [];
            }
            res.status = true;
            res.message = resApi.Message
            return res;
        }
        res.message = resApi.Message;
        return res;
    }

    const deleteFileDocument = async (): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }
        let docId;
        data?.documents_selected?.map(x => {
            return docId = x.id;
        })


        let resApi = await AccountingAPI.deleteFileDocumentsFileAđvanceBill(data.id, docId);
        if (resApi.Status) {
            let detail = await getDetailAđvanceRefundMoney(data.id!);
            if (detail) {
                data.attachments = detail?.data?.attachments || [];
            }
            res.status = true;
            res.message = resApi.Message
            return res;
        }
        res.message = resApi.Message;
        return res;
    }

    return {
        data: data,
        clearData,
        convertProponent,
        convertToApprovals,
        deleteApprovals,
        getDetailBankAccount,
        onCreateAdvanceRefundMoney,
        onValidate,
        uploadDocuments,
        editNameDocument,
        deleteFileDocument,
        addItemDetail,
        deleteItemDetail,
        handleUpdateStatus,
        resendRequest,
        handleCancelAdvanceRefundMoney,
        handleUpdateAdvanceRefundMoney,
        onRefundMoney,
        getDetailBill,
        onValidateIncomeSheetAdvance
    }
}






