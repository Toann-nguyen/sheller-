import { observer } from "mobx-react";
import React, { useEffect } from "react";
import { IContextFilter } from "../../../based/context";
import { BankAccountAPI, ProductAPI } from "../../../based/servers";
import { CompanyDetailBankAccountModel, ResponseUseCase, VendorDetailModel } from "../../../models";
import { OBJECT_TYPE_BANK_ACCOUNT } from "../../../models/bank-account-model";


export class VendorDetailContextType {
    vendorId?: number;
    data?: VendorDetailModel = new VendorDetailModel();
    setData?: (data: VendorDetailModel) => void;
    dataUpdateVendor?: VendorDetailModel = new VendorDetailModel();
    dataCreateBank?: CompanyDetailBankAccountModel = new CompanyDetailBankAccountModel();
    setDataCreateBank?: (data: CompanyDetailBankAccountModel) => void;
    onValidateFormCreateBank!: () => Promise<any>;
    onCreateBank!: () => Promise<any>;
    setDataUpdateVendor!: (data: VendorDetailModel) => void;
    dataBankAccount?: CompanyDetailBankAccountModel[] = [];
    onUpdateBankAccount!: (id: number) => Promise<any>;
    isUpdateBankAccount?: boolean;
    getItemUpdateBankAccount!: (bankAccountId: number) => Promise<any>;
    onDeleteBankAccount!: (id: number) => Promise<any>;
    onUpdateIndustryVendorDetail!: () => Promise<any>;
    onResetFormBankAccount!: () => void;
}

export const VendorDetailContext = React.createContext<VendorDetailContextType>({
    vendorId: undefined,
    data: undefined,
    setData: (data: VendorDetailModel) => { },
    dataUpdateVendor: new VendorDetailModel(),
    dataCreateBank: new CompanyDetailBankAccountModel(),
    onValidateFormCreateBank: () => new Promise(() => { }),
    onCreateBank: () => new Promise(() => { }),
    setDataCreateBank: (data: CompanyDetailBankAccountModel) => { },
    setDataUpdateVendor: (data: VendorDetailModel) => { },
    dataBankAccount: [],
    onUpdateBankAccount: () => new Promise(() => { }),
    isUpdateBankAccount: false,
    getItemUpdateBankAccount: () => new Promise(() => { }),
    onDeleteBankAccount: () => new Promise(() => { }),
    onUpdateIndustryVendorDetail: () => new Promise(() => { }),
    onResetFormBankAccount: () => { }
});

export class VendorFilterType extends IContextFilter {

};

export const useVendorDetailContext = () => React.useContext(VendorDetailContext)

interface IProviderProps {
    children: React.ReactNode
    vendorId: number;
}

const VendorDetailProvider = observer(({ children, vendorId }: IProviderProps) => {
    const [data, setData] = React.useState<VendorDetailModel>(new VendorDetailModel());
    const [dataUpdateVendor, setDataUpdateVendor] = React.useState<VendorDetailModel>(new VendorDetailModel());
    const [dataBankAccount, setDataBankAccount] = React.useState<CompanyDetailBankAccountModel[]>([]);
    const [dataCreateBank, setDataCreateBank] = React.useState<CompanyDetailBankAccountModel>(new CompanyDetailBankAccountModel());
    const [isUpdateBankAccount, setIsUpdateBankAccount] = React.useState<boolean>(false);

    const onValidateFormCreateBank = async () => {
        dataCreateBank.errorAccountHolder = undefined;
        dataCreateBank.errorBankName = undefined;
        dataCreateBank.errorAccountNumber = undefined;
        dataCreateBank.errorAccountType = undefined;

        let isValid = true
        if (dataCreateBank.account_name == undefined || dataCreateBank.account_name == null) {
            isValid = false
            dataCreateBank.errorAccountHolder = "error_account_name"
        }
        if (dataCreateBank.bank_name === undefined || dataCreateBank.bank_name === null) {
            isValid = false
            dataCreateBank.errorBankName = "error_bank_name"
        }
        if (!dataCreateBank.account_number) {
            isValid = false
            dataCreateBank.errorAccountNumber = "error_account_number"
        }
        if (dataCreateBank.account_number && !Number(dataCreateBank.account_number)) {
            isValid = false
            dataCreateBank.errorAccountNumber = "error_account_number2"
        }

        return isValid
    }

    const getVendorDetail = async () => {
        let resApi = await ProductAPI.getVendorDetail(vendorId)
        if (resApi.Status) {
            const newData = new VendorDetailModel();
            Object.assign(data, { ...newData, ...resApi.Data.data });
        }
    }

    const getListBankAccount = async () => {
        let resApi = await BankAccountAPI.listBankAccountByVendor(vendorId)
        if (resApi.Status) {
            const datas = resApi.Data.data;
            setDataBankAccount(datas);
        }

    }


    const onCreateBank = async (): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: undefined
        }

        let params = { ...dataCreateBank, object_type: OBJECT_TYPE_BANK_ACCOUNT.VENDOR, object_id: vendorId }
        let resApi = await BankAccountAPI.createBankAccount(params)
        if (resApi.Status) {
            await getListBankAccount()
            setDataCreateBank(new CompanyDetailBankAccountModel())
            res.status = true
            res.message = resApi.Message
        } else {
            res.status = false
            res.message = resApi.Message
        }
        return res
    }

    const onUpdateBankAccount = async (id: number): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: undefined
        }

        const params = {
            ...dataCreateBank,
            object_type: OBJECT_TYPE_BANK_ACCOUNT.VENDOR, object_id: vendorId
        }
        await BankAccountAPI.updateBankAccount(id, params).then(async resApi => {
            if (resApi.Status) {
                res.status = true
                res.message = resApi.Message
                await getListBankAccount()
                onResetFormBankAccount()
            } else {
                res.status = false
                res.message = resApi.Message
            }
        })
        return res;
    }

    const onResetFormBankAccount = () => {
        setIsUpdateBankAccount(false);
        setDataCreateBank(new CompanyDetailBankAccountModel())
    }

    const getItemUpdateBankAccount = async (bankAccountId) => {
        let resApi = await BankAccountAPI.detailBankAccount(bankAccountId)
        if (resApi.Status) {
            const datas = resApi.Data.data;
            Object.assign(dataCreateBank, { ...datas });
            dataCreateBank.bankObject = {
                id: datas.bank_id,
                code: datas.bank_code,
                bin: datas.bank_bin,
                name: datas.bank_name,
                shortName: datas.bank_short_name,
                logo: datas.bank_logo,
                transferSupported: datas.bank_transfer_supported,
            }
            setIsUpdateBankAccount(true);
        }
    }

    const onDeleteBankAccount = async (id: number): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: undefined
        }

        await BankAccountAPI.deleteBankAccount(id).then(async resApi => {
            if (resApi.Status) {
                res.status = true
                res.message = resApi.Message
                await getListBankAccount()
            } else {
                res.status = false
                res.message = resApi.Message
            }
        })
        return res;
    }


    const onUpdateIndustryVendorDetail = async () => {
        const res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: undefined
        }
        const param = {}
        let resApi = await ProductAPI.updateIndustryVendor(vendorId, param)
        if (resApi.Status) {
            await getVendorDetail();
            res.status = true
            res.message = resApi.Message
        } else {
            res.status = false
            res.message = resApi.Message
        }
        return res;
    }



    useEffect(() => {
        getVendorDetail();
        getListBankAccount();
    }, [])


    const value = {
        vendorId,
        data,
        dataUpdateVendor,
        setDataUpdateVendor,
        dataBankAccount,
        dataCreateBank,
        setDataCreateBank,
        onValidateFormCreateBank,
        onCreateBank,
        onUpdateBankAccount,
        isUpdateBankAccount,
        getItemUpdateBankAccount,
        onDeleteBankAccount,
        onUpdateIndustryVendorDetail,
        onResetFormBankAccount
    }
    return <VendorDetailContext.Provider value={value}>
        {children}
    </VendorDetailContext.Provider>
})
export { VendorDetailProvider };
// export { ContractDetailsProvider };


