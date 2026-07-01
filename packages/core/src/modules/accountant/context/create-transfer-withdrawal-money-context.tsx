import { runInAction } from "mobx";
import { observer } from "mobx-react";
import React, { useContext, useEffect, useState } from "react";
import { AccountingAPI } from "../../../based/servers";
import { AccountTransferMoneyModel, BanksModel, CreateAdvanceRefundMoneyModel, CreateTransferWithdrawalMoneyModel, FORM_TYPE_TRANSFER_MONEY, MoneyAccountModel, ResponseUseCase, SpendingPlanModel, TRANSFER_WITHDRAWAL_MONEY_RECEIVER_TYPE, TRANSFER_WITHDRAWAL_MONEY_STATUS, TRANSFER_WITHDRAWAL_MONEY_TYPE } from "../../../models";
import { useCreateAdvanceRefundMoneyContext } from "./create-advance-refund-money-provider";

export type CreateTransferWithdrawalMoneyContextType = {
    data: CreateTransferWithdrawalMoneyModel;
    setData: (value: CreateTransferWithdrawalMoneyModel) => void;
    onSelectRefenecSubject: (item: any) => void;
    clearData: () => void;
    onCreateTransferMoney: () => Promise<any>;
    onCreateTrnasferExpenseBillQuick: () => Promise<ResponseUseCase<any>>;
    initDataUpdate: (id: any) => void;
    initDataDetailBill: (item: SpendingPlanModel) => Promise<any>;
    handleUpdateStatusTransferMoney: (idItem: any, status: number) => Promise<any>;
    onValidate: () => boolean;
    onCreateTransferMoneyForAdvance: () => Promise<any>;
    mappingAccountToBankObject: (item: AccountTransferMoneyModel) => BanksModel;
}
export const CreateTransferWithdrawalMoneyContext = React.createContext<CreateTransferWithdrawalMoneyContextType>({
    data: new CreateTransferWithdrawalMoneyModel(),
    setData: (value: CreateTransferWithdrawalMoneyModel) => { throw "" },
    onSelectRefenecSubject: (item: any) => { throw "" },
    clearData: () => { throw "" },
    onCreateTransferMoney: () => new Promise(() => { }),
    onCreateTrnasferExpenseBillQuick: () => new Promise(() => { }),
    initDataUpdate: (id: any) => { throw "" },
    initDataDetailBill: (item: SpendingPlanModel) => new Promise(() => { }),
    handleUpdateStatusTransferMoney: (idItem: any, status: number) => new Promise(() => { }),
    onValidate: () => { throw "" },
    onCreateTransferMoneyForAdvance: () => new Promise(() => { }),
    mappingAccountToBankObject: (item: AccountTransferMoneyModel) => { throw "" }
});
export function useCreateTransferWithdrawalMoneyContext(): CreateTransferWithdrawalMoneyContextType {
    return useContext(CreateTransferWithdrawalMoneyContext)
}

interface IProps {
    children: React.ReactNode;
}

export const CreateTransferWithdrawalMoneyProvider = observer(({ children }: IProps) => {
    const zoomUsValue = useProviderCreateTransferWithdrawalMoneyContext()
    return <CreateTransferWithdrawalMoneyContext.Provider value={zoomUsValue}>{children}</CreateTransferWithdrawalMoneyContext.Provider>
})

function useProviderCreateTransferWithdrawalMoneyContext(): CreateTransferWithdrawalMoneyContextType {
    const [data, setData] = useState<CreateTransferWithdrawalMoneyModel>(new CreateTransferWithdrawalMoneyModel())
    const { data: dataAdvance } = useCreateAdvanceRefundMoneyContext();
    useEffect(() => {
        if (data.type === TRANSFER_WITHDRAWAL_MONEY_TYPE.OTHER) {
            data.receiver_information!.type = TRANSFER_WITHDRAWAL_MONEY_RECEIVER_TYPE.PERSONAL;
        }
    }, [])
    const onValidate = () => {
        data.err_amount = undefined;
        data.err_fee = undefined;
        data.err_content = undefined;
        data.err_source_account = undefined;
        data.err_expense_sheet = undefined;
        data.err_reason_for_transfer = undefined;
        data.err_owner = undefined;
        data.err_bank = undefined;
        data.err_account_number = undefined;
        data.err_receiver_name = undefined
        data.err_receiver_phone_number = undefined
        data.err_receiver_tax_code = undefined
        data.err_receiver_address2 = undefined
        data.err_receiver_address = undefined
        data.err_source_account_holder = undefined
        let isValid = true;

        if (Number(data.amount) > Number(data.source_account?.source_account_balance_after)) {
            isValid = false;
            data.err_amount = "err_amount"
        }
        if (!data.amount || Number(data.amount) <= 0) {
            isValid = false;
            data.err_amount = "please_enter_amount"
        }
        if (!data.fee) {
            isValid = false;
            data.err_fee = "please_enter_fee"
        }
        if (data.type === TRANSFER_WITHDRAWAL_MONEY_TYPE.BILL) {
            if (!data.expense_sheet_id) {
                isValid = false;
                data.err_expense_sheet = "please_select_expense_sheets"
            }

            if (!data.amount) {
                isValid = false;
                data.err_amount = "please_enter_amount"
            }
            if (!data.content) {
                isValid = false;
                data.err_reason_for_transfer = "please_enter_reason_for_transfer"
            }
            if (!data.destination_account?.bank_bin && (data.transfer_type === FORM_TYPE_TRANSFER_MONEY.BANK)) {
                isValid = false;
                data.err_bank = "please_enter_bank"
            }
            if (!data.destination_account?.number && (data.transfer_type === FORM_TYPE_TRANSFER_MONEY.BANK)) {
                isValid = false;
                data.err_account_number = "please_enter_account_number"
            }
            if (!data.destination_account?.owner && (data.transfer_type === FORM_TYPE_TRANSFER_MONEY.BANK)) {
                isValid = false;
                data.err_owner = "please_enter_owner"
            }
        }
        if (data.type === TRANSFER_WITHDRAWAL_MONEY_TYPE.INTERNAL_ACCOUNT) {
            if (!data.source_account?.owner) {
                isValid = false;
                data.err_source_account = "please_select_source_account"
            }
            if (!data.source_account_holder) {
                isValid = false;
                data.err_source_account_holder = "please_enter_owner"
            }
            if (!data.content) {
                isValid = false;
                data.err_reason_for_transfer = "please_enter_reason_for_transfer"
            }
        }
        if (data.type === TRANSFER_WITHDRAWAL_MONEY_TYPE.OTHER) {
            if (!data.source_account?.owner) {
                isValid = false;
                data.err_source_account = "please_select_source_account"
            }
            if (!data.source_account_holder) {
                isValid = false;
                data.err_source_account_holder = "please_enter_owner"
            }
            if (!data.content) {
                isValid = false;
                data.err_reason_for_transfer = "please_enter_reason_for_transfer"
            }
            if (!data.bank?.bin && (data.transfer_type === FORM_TYPE_TRANSFER_MONEY.BANK)) {
                isValid = false;
                data.err_bank = "please_enter_bank"
            }
            if (!data.account_number && (data.transfer_type === FORM_TYPE_TRANSFER_MONEY.BANK)) {
                isValid = false;
                data.err_account_number = "please_enter_account_number"
            }
            if (!data.owner && (data.transfer_type === FORM_TYPE_TRANSFER_MONEY.BANK)) {
                isValid = false;
                data.err_owner = "please_enter_owner"
            }
            if (!data.receiver_information?.name && data.receiver_information?.type === TRANSFER_WITHDRAWAL_MONEY_RECEIVER_TYPE.PERSONAL) {
                isValid = false;
                data.err_receiver_name = "please_enter_name_benefical"
            }
            if (!data.receiver_information?.name && data.receiver_information?.type === TRANSFER_WITHDRAWAL_MONEY_RECEIVER_TYPE.COMPANY) {
                isValid = false;
                data.err_receiver_name = "please_enter_enterprise"
            }
            if (!data.receiver_information?.phone_number && data.receiver_information?.type === TRANSFER_WITHDRAWAL_MONEY_RECEIVER_TYPE.PERSONAL) {
                isValid = false;
                data.err_receiver_phone_number = "please_enter_phone_number"
            }
            if (!data.receiver_information?.tax_code && data.receiver_information?.type === TRANSFER_WITHDRAWAL_MONEY_RECEIVER_TYPE.COMPANY) {
                isValid = false;
                data.err_receiver_tax_code = "please_enter_tax_code"
            }
            if (!data.receiver_information?.address) {
                isValid = false;
                data.err_receiver_address = "please_enter_address"
            }
            if (!data.receiver_information?.district_gso_id && !data.receiver_information?.province_gso_id && !data.receiver_information?.ward_gso_id) {
                isValid = false;
                data.err_receiver_address2 = "please_enter_address2"
            }
        }
        return isValid

    }

    async function initDataDetailBill(item: SpendingPlanModel) {
        Object.assign(data, new CreateTransferWithdrawalMoneyModel());
        runInAction(() => {
            data.expense_sheet_id = item.id;
            data.code = item.code;
            data.type = TRANSFER_WITHDRAWAL_MONEY_TYPE.BILL;
            data.status = 2;
            data.amount = item.amount;
            data.content = item.descriptions;

            const newData = new AccountTransferMoneyModel();
            newData.id = item?.id;
            newData.number = item?.bank_info?.number;
            newData.owner = item?.bank_info?.owner;
            newData.bank_name = item?.bank_info?.bank_name;
            newData.bank_logo = item?.bank_info?.bank_logo;
            newData.bank_bin = item?.bank_info?.bank_bin;
            newData.account_type_id = item?.bank_info?.account_type_id;
            newData.account_type_name = item?.bank_info?.account_type_name;
            data.destination_account = newData;
        })
    }


    const initDataUpdate = async (id) => {
        let resDetail = await getDetailTransferWithdrawalMoney(id);
        Object.assign(data, new CreateTransferWithdrawalMoneyModel());
        runInAction(() => {
            data.id = resDetail.id;
            data.type = resDetail.type;
            data.status = resDetail.status;
            data.destination_account = resDetail.destination_account;
            data.source_account = resDetail.source_account;
            data.code = resDetail.code;
            data.expense_sheet = {
                id: resDetail.expense_sheet?.id,
                code: resDetail.expense_sheet?.code,
                receiver_id: resDetail.expense_sheet?.receiver_id,
                receiver_name: resDetail.expense_sheet?.receiver_name,
                receiver_type: resDetail.expense_sheet?.receiver_type,
                province: resDetail.expense_sheet?.province,
                district: resDetail.expense_sheet?.district,
                ward: resDetail.expense_sheet?.ward,
            }
            data.content = resDetail.content;
            data.amount = resDetail.amount;
            data.fee = resDetail.fee;
            data.created_at = resDetail.created_at;
            data.destination_account_reference = resDetail.destination_account;
            data.source_account_reference = resDetail.source_account;
            data.expanse_sheets = {
                code: resDetail.code,
                amount: resDetail.source_account?.amount,
                descriptions: resDetail.source_account?.content,
                bank_info: {
                    id: resDetail.source_account.id,
                    number: resDetail.source_account.number,
                    owner: resDetail.source_account.owner,
                    bank_name: resDetail.source_account.bank_name,
                    bank_logo: resDetail.source_account.bank_logo,
                    bank_bin: resDetail.source_account.bank_bin,
                }
            };
            data.created_by_id = resDetail.created_by_id;
            data.created_by_name = resDetail.created_by_name;
            data.receiver_information = resDetail.receiver_information;
            data.source_account_balance_after = resDetail.source_account_balance_after;
        })
    }

    const getDetailBill = async (id) => {
        let res = await AccountingAPI.detailExpensePlan(id);
        if (res.Status) {
            return res.Data.data;
        }
        return undefined;
    }

    const getDetailTransferWithdrawalMoney = async (id) => {
        let res = await AccountingAPI.detailTransferMoney(id);
        if (res.Status) {
            return res.Data.data;
        }
        return undefined;
    }

    const mappingBillToReferenceSubject = (item: SpendingPlanModel) => {
        data.expanse_sheets = item;
        data.amount = item.amount !== undefined ? item.amount : 0;
        data.expense_sheet_id = item.id;
        data.content = item.descriptions;
        const newData = new AccountTransferMoneyModel();
        newData.id = item?.id;
        newData.number = item?.bank_info?.number;
        newData.owner = item?.bank_info?.owner;
        newData.bank_name = item?.bank_info?.bank_name;
        newData.bank_logo = item?.bank_info?.bank_logo;
        newData.bank_bin = item?.bank_info?.bank_bin;
        newData.account_type_id = item?.bank_info?.account_type_id;
        newData.account_type_name = item?.bank_info?.account_type_name;
        newData.vietqr_bank_id = item?.bank_info?.vietqr_bank_id;
        data.destination_account = newData;
    }

    const mappingInternalAccountToReferenceSubject = (item: MoneyAccountModel) => {
        data.source_account_reference = item;
        data.content = "Chuyển tiền tài khoản nội bộ";
        data.source_account = mappingAccountReferenceToObject(item)
    }

    const mappingOtherToReferenceSubject = (item) => {
        data.source_account_reference = item;
        data.content = "Chuyển tiền tài khoản khác";
        data.source_account = mappingAccountReferenceToObject(item)
    }

    const mappingAccountReferenceToObject = (item) => {
        const newData = new AccountTransferMoneyModel();
        newData.id = item?.id;
        newData.number = item?.number;
        newData.owner = item?.owner;
        newData.bank_name = item?.bank_name;
        newData.bank_logo = item?.bank_logo;
        newData.bank_bin = item?.bank_bin;
        newData.source_account_balance_after = item?.balance;
        newData.account_type_id = item?.account_type?.id;
        newData.account_type_name = item?.account_type?.text;
        return newData;
    }

    const mappingAccountToBankObject = (item: AccountTransferMoneyModel) => {
        const newData = new BanksModel();
        newData.id = item?.id;
        newData.name = item?.bank_name;
        newData.bin = item?.bank_bin;
        newData.logo = item?.bank_logo;
        return newData;
    }

    const onSelectRefenecSubject = (item: any) => {
        try {
            if (data.type == TRANSFER_WITHDRAWAL_MONEY_TYPE.BILL) {
                mappingBillToReferenceSubject(item)
            }
            if (data.type == TRANSFER_WITHDRAWAL_MONEY_TYPE.INTERNAL_ACCOUNT) {
                mappingInternalAccountToReferenceSubject(item)
            }
            if (data.type == TRANSFER_WITHDRAWAL_MONEY_TYPE.OTHER) {
                mappingOtherToReferenceSubject(item)
            }
        }
        catch (e) {
            console.warn(e);
        }
    }
    const clearData = () => {
        Object.assign(data, { ...new CreateTransferWithdrawalMoneyModel(), type: data.type });
        if (data.type === TRANSFER_WITHDRAWAL_MONEY_TYPE.OTHER) {
            data.receiver_information!.type = TRANSFER_WITHDRAWAL_MONEY_RECEIVER_TYPE.PERSONAL;
        }
    }

    const mappingDestinationAccount = () => {
        const newData = new AccountTransferMoneyModel();
        newData.id = data.destination_account?.id;
        newData.number = data.account_number;
        newData.owner = data.owner;
        newData.bank_name = data.bank?.name;
        newData.bank_bin = data.bank?.bin;
        newData.bank_logo = data.bank?.logo;
        newData.account_type_id = data.destination_account?.account_type_id;
        newData.account_type_name = data.destination_account?.account_type_name;
        newData.vietqr_bank_id = data.bank?.id;
        return newData;
    };

    const onCreateTrnasferExpenseBillQuick = async (): Promise<any> => {
        let res = {
            status: false,
            data: undefined,
            message: ''
        }
        data.source_account = mappingAccountReferenceToObject(data.source_account_reference);


        let param = {
            type: data.type,
            status: data.status,
            amount: data.amount,
            expense_sheet_id: data.expanse_sheets?.id,
            fee: data.fee,
            content: data.content,
            transfer_type: data.transfer_type,
            source_account: data.source_account,
            destination_account: mappingDestinationAccount(),
            receiver_information: data.receiver_information,
        }
        if(data.transfer_type == FORM_TYPE_TRANSFER_MONEY.CASH ) {
            param.destination_account = undefined as any
        }

        let resApi = await AccountingAPI.createTransferMoney(param);
        if (resApi.Status) {
            res.message = resApi.Message;
            res.status = true;
            res.data = resApi.Data.data;
        }
        res.message = resApi.Message;
        return res;
    }


    const onCreateTransferMoney = async (): Promise<any> => {
        let res = {
            status: false,
            data: undefined,
            message: ''
        }

        if (data.type === TRANSFER_WITHDRAWAL_MONEY_TYPE.BILL) {
            data.source_account = mappingAccountReferenceToObject(data.source_account_reference);
        }

        if (data.type === TRANSFER_WITHDRAWAL_MONEY_TYPE.INTERNAL_ACCOUNT) {
            data.destination_account = mappingAccountReferenceToObject(data.destination_account_reference);
        }

        if (data.type === TRANSFER_WITHDRAWAL_MONEY_TYPE.OTHER) {
            data.source_account = mappingAccountReferenceToObject(data.source_account_reference);
            const newData = new AccountTransferMoneyModel();
            newData.id = data.bank?.id;
            newData.bank_logo = data.bank?.logo;
            newData.bank_name = data.bank?.name;
            newData.bank_bin = data.bank?.bin;
            newData.number = data.account_number;
            newData.owner = data.owner;
            newData.account_type_id = data?.destination_account_reference?.account_type?.id;
            newData.account_type_name = data?.destination_account_reference?.account_type?.name;
            data.destination_account = newData;
        }

        let param: any = {
            id: data?.id,
            type: data.type,
            status: data.status,
            amount: data.amount,
            fee: data.fee,
            content: data.content,
            source_account: data.source_account,
            destination_account: data.destination_account,
            receiver_information: data.receiver_information,
            transfer_type: data.transfer_type,
            source_account_holder: data.source_account_holder,
        }

        if (data.type === TRANSFER_WITHDRAWAL_MONEY_TYPE.BILL) {
         param.expense_sheet_id = data.expanse_sheets?.id
        }

        let resApi;
        if (param.id) {
            resApi = await AccountingAPI.updateTransferMoney(param.id, param);
        } else {
            resApi = await AccountingAPI.createTransferMoney(param);
        }
        if (resApi.Status) {
            res.message = resApi.Message;
            res.status = true;
            res.data = resApi.Data.data;
        }
        res.message = resApi.Message;
        return res;
    }

    const handleUpdateStatusTransferMoney = async (idItem, status) => {
        let res = {
            status: false,
            data: undefined,
            message: ''
        }
        let param = {
            status: status
        }
        let resApi = await AccountingAPI.updateTransferMoney(idItem, param);
        if (resApi.Status) {
            res.message = resApi.Message;
            res.status = true;
            res.data = resApi.Data.data;
        }
        return res;
    }

    const convertDataAdvanceMoneyToTransferMoney = (dataAdvance: CreateAdvanceRefundMoneyModel) => {
        let newData = new CreateTransferWithdrawalMoneyModel();
        newData.type = TRANSFER_WITHDRAWAL_MONEY_TYPE.BILL;
        newData.status = TRANSFER_WITHDRAWAL_MONEY_STATUS.TRANSFERRED;
        newData.amount = dataAdvance.amount;
        newData.fee = "0";
        newData.content = dataAdvance.content;
        newData.expense_sheet_id = dataAdvance?.expense_sheet_id;
        newData.source_account = mappingAccountReferenceToObject(data.source_account_reference);
        newData.receiver_information = {
            type: TRANSFER_WITHDRAWAL_MONEY_RECEIVER_TYPE.PERSONAL,
            ...dataAdvance.receiver_info
        }
        newData.destination_account = dataAdvance.receiver_bank_account;
        return newData;
    }

    const onCreateTransferMoneyForAdvance = async (): Promise<any> => {
        let res = {
            status: false,
            data: undefined,
            message: ''
        }
        let params = convertDataAdvanceMoneyToTransferMoney(dataAdvance);
        let resApi = await AccountingAPI.createTransferMoney(params);
        if (resApi.Status) {
            res.message = resApi.Message;
            res.status = true;
            res.data = resApi.Data.data;
        }
        res.message = resApi.Message;
        return res;
    }

    return {
        data: data,
        setData: setData,
        onSelectRefenecSubject: onSelectRefenecSubject,
        clearData: clearData,
        onCreateTransferMoney: onCreateTransferMoney,
        initDataUpdate: initDataUpdate,
        initDataDetailBill: initDataDetailBill,
        onCreateTrnasferExpenseBillQuick,
        handleUpdateStatusTransferMoney: handleUpdateStatusTransferMoney,
        onValidate: onValidate,
        onCreateTransferMoneyForAdvance: onCreateTransferMoneyForAdvance,
        mappingAccountToBankObject: mappingAccountToBankObject
    }
}