import { observer } from "mobx-react";
import moment from "moment";
import React, { useEffect } from "react";
import { validatePhoneNumber } from "../../../based/common";
import { IContextFilter } from "../../../based/context";
import { CompanyAPI } from "../../../based/servers";
import { CompanyDetailBankAccountModel, CompanyDetailContactPointModel, CompanyDetailContractModel, CompanyDetailFieldOfActivityModel, CompanyDetailOrderModel, CompanyDetailSumaryDetailModel, CompanyDetailTransactionModel, CompanyModel, DebtCompanyModel, ResponseUseCase } from "../../../models";
import { CompanyDetailUseCase } from "../usecase";


export class CompanyDetailContextType {
    companyId?: number;
    dataDetail?: CompanyModel = new CompanyModel();
    setDataDetail?: (data: CompanyModel) => void;
    dataUpdateCompany?: CompanyModel = new CompanyModel();
    onValidate!: () => Promise<any>;
    dataCreateBank?: CompanyDetailBankAccountModel = new CompanyDetailBankAccountModel();
    setDataCreateBank?: (data: CompanyDetailBankAccountModel) => void;
    onValidateFormCreateBank!: () => Promise<any>;
    onCreateBank!: () => Promise<any>;
    setDataUpdateCompany!: (data: CompanyModel) => void;
    dataBankAccount?: CompanyDetailBankAccountModel[] = [];
    dataCompanyDetailOrder?: CompanyDetailOrderModel[];
    dataCompanyDetailContract?: CompanyDetailContractModel[];
    dataCompanyDetailSumary: CompanyDetailSumaryDetailModel = new CompanyDetailSumaryDetailModel();
    dataCompanyDetailTransaction?: CompanyDetailTransactionModel[];
    dataCompanyDetailFieldOfActivity?: CompanyDetailFieldOfActivityModel[];
    dataCompanyDetailContactPoint?: CompanyDetailContactPointModel[];
    onUpdateCompany!: (id: number) => Promise<ResponseUseCase<any>>;
    // datasCompanyDetailSumaryDetail?: CompanyDetailSumaryDetail;
    getItemUpdateBankAccount?: (bankAccountId: number) => Promise<any>;
    isUpdateBankAccount?: boolean;
    setIsUpdateBankAccount?: (value: boolean) => void;
    onUpdateBankAccount?: (id: number) => Promise<ResponseUseCase<any>>;
    onDeleteBankAccount?: (id: number) => Promise<ResponseUseCase<any>>;
    onUpdateIndustryCompanyDetail!: () => Promise<any>;
    dataDebtCompanyDetail?: DebtCompanyModel = new DebtCompanyModel();
    onResetFormBankAccount!: () => void;
}

export const CompanyDetailContext = React.createContext<CompanyDetailContextType>({
    companyId: undefined,
    dataDetail: undefined,
    setDataDetail: (data: CompanyModel) => { },
    dataUpdateCompany: new CompanyModel(),
    onValidate: () => new Promise(() => { }),
    dataCreateBank: new CompanyDetailBankAccountModel(),
    onValidateFormCreateBank: () => new Promise(() => { }),
    onCreateBank: () => new Promise(() => { }),
    setDataCreateBank: (data: CompanyDetailBankAccountModel) => { },
    setDataUpdateCompany: (data: CompanyModel) => { },
    dataBankAccount: [],
    dataCompanyDetailOrder: [],
    dataCompanyDetailContract: [],
    dataCompanyDetailSumary: new CompanyDetailSumaryDetailModel(),
    dataCompanyDetailTransaction: [],
    dataCompanyDetailFieldOfActivity: [],
    dataCompanyDetailContactPoint: [],
    onUpdateCompany: (id: number) => new Promise(() => { }),
    getItemUpdateBankAccount: (bankAccountId: number) => new Promise(() => { }),
    isUpdateBankAccount: false,
    setIsUpdateBankAccount: (value: boolean) => { },
    onUpdateBankAccount: (id: number) => new Promise(() => { }),
    onDeleteBankAccount: (id: number) => new Promise(() => { }),
    onUpdateIndustryCompanyDetail: () => new Promise(() => { }),
    dataDebtCompanyDetail: new DebtCompanyModel(),
    onResetFormBankAccount: () => { }
});

export class CompanyFilterType extends IContextFilter {

};

export const useCompanyDetailContext = () => React.useContext(CompanyDetailContext)

interface IProviderProps {
    children: React.ReactNode
    companyId: number;
}

const CompanyDetailProvider = observer(({ children, companyId }: IProviderProps) => {
    const [dataDetail, setDataDetail] = React.useState<CompanyModel>(new CompanyModel());
    const [dataUpdateCompany, setDataUpdateCompany] = React.useState<CompanyModel>(new CompanyModel());
    const [dataBankAccount, setDataBankAccount] = React.useState<CompanyDetailBankAccountModel[]>([]);
    const [dataCreateBank, setDataCreateBank] = React.useState<CompanyDetailBankAccountModel>(new CompanyDetailBankAccountModel());
    const [dataCompanyDetailOrder, setDataCompanyDetailOrder] = React.useState<CompanyDetailOrderModel[]>([]);
    const [dataCompanyDetailContract, setDataCompanyDetailContract] = React.useState<CompanyDetailContractModel[]>([]);
    const [dataCompanyDetailSumary, setDataCompanyDetailSumary] = React.useState<CompanyDetailSumaryDetailModel>(new CompanyDetailSumaryDetailModel());
    const [dataCompanyDetailContactPoint, setDataCompanyDetailContactPoint] = React.useState<CompanyDetailContactPointModel[]>([]);
    const [isUpdateBankAccount, setIsUpdateBankAccount] = React.useState<boolean>(false);
    const [dataDebtCompanyDetail, setDataDebtCompanyDetail] = React.useState<DebtCompanyModel>(new DebtCompanyModel());

    const onValidate = async () => {
        dataUpdateCompany.errorName = undefined
        dataUpdateCompany.errorEmail = undefined
        dataUpdateCompany.errorTaxCode = undefined
        dataUpdateCompany.errorPhoneNumber = undefined
        dataUpdateCompany.errorProvince = undefined
        let isValid = true

        if (dataUpdateCompany.name === undefined || dataUpdateCompany.name === null || dataUpdateCompany.name === "") {
            isValid = false
            dataUpdateCompany.errorName = "error_company_name"
        }
        if (!dataUpdateCompany.email) {
            isValid = false
            dataUpdateCompany.errorEmail = "error_input_email"
        }
        if (dataUpdateCompany.email && !/^\w+([.-]?\w+)@\w+([.-]?\w+)(.\w{2,3})+$/.test(dataUpdateCompany.email)) {
            isValid = false
            dataUpdateCompany.errorEmail = "error_input_email2"
        }
        if (dataUpdateCompany.tax_code === undefined || dataUpdateCompany.tax_code === null) {
            isValid = false
            dataUpdateCompany.errorTaxCode = "error_tax_code"
        }
        if (!dataUpdateCompany.phone_number) {
            isValid = false
            dataUpdateCompany.errorPhoneNumber = "error_input_phone_number"
        }
        if (dataUpdateCompany.phone_number && !validatePhoneNumber(dataUpdateCompany.phone_number)) {
            isValid = false
            dataUpdateCompany.errorPhoneNumber = "error_input_phone_number2"
        }
        if (dataUpdateCompany.province === undefined || dataUpdateCompany.province === null) {
            isValid = false
            dataUpdateCompany.errorProvince = "error_input_province"
        }

        return isValid
    }

    const onValidateFormCreateBank = async () => {
        dataCreateBank.errorAccountHolder = undefined;
        dataCreateBank.errorBankName = undefined;
        dataCreateBank.errorAccountNumber = undefined;
        dataCreateBank.errorAccountType = undefined;

        let isValid = true
        if (dataCreateBank.account_name == undefined || dataCreateBank.account_name == null || dataCreateBank.account_name == "") {
            isValid = false
            dataCreateBank.errorAccountHolder = "error_account_name"
        }
        if (dataCreateBank.bank_name === undefined || dataCreateBank.bank_name === null || dataCreateBank.bank_name == "") {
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

    const getDetailCompany = async () => {
        let resApi = await CompanyAPI.detailCompany(companyId)
        if (resApi.Status) {
            const newData = new CompanyModel();
            setDataDetail(resApi.Data.data)
            Object.assign(dataUpdateCompany, { ...newData, ...resApi.Data.data });

            // setDataDetail(data);
            // setDataUpdateCompany(data);
        }
    }

    const getListBankAccount = async () => {
        let resApi = await CompanyAPI.getListBankAccount(companyId)
        if (resApi.Status) {
            const datas = resApi.Data.data;
            setDataBankAccount(datas);
        }

    }

    const getItemUpdateBankAccount = async (bankAccountId) => {
        let resApi = await CompanyAPI.getBankAccount(bankAccountId)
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



    const onUpdateBankAccount = async (id: number): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: undefined
        }

        const params = {
            ...dataCreateBank,
            object_type: 2, is_default: 1, object_id: companyId
        }
        await CompanyAPI.updateBankAccount(id, params).then(async resApi => {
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

    const onDeleteBankAccount = async (id: number): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: undefined
        }

        await CompanyAPI.deleteBankAccount(id).then(async resApi => {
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

    const getListDetailCompanyContract = async (): Promise<any> => {
        const param = {
            object_type: 2,
            object_id: companyId
        }
        const uc = new CompanyDetailUseCase();

        // let rs = await uc.fetchOrderInternal();
        const resApi = await CompanyAPI.getCompanyDetailContracts({ ...param })
        if (resApi.Status) {
            setDataCompanyDetailContract([...resApi.Data.data])
        }
    }
    const onUpdateCompany = async (id: number): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: undefined
        }

        const params = {
            ...dataUpdateCompany,
            operating_day: moment(dataUpdateCompany.operating_day).format('YYYY-MM-DD'),
        }
        await CompanyAPI.updateCompany(id, params).then(resApi => {
            if (resApi.Status) {
                res.status = true
                res.message = "Cập nhật thành công"
                setDataDetail(dataUpdateCompany)
            } else {
                res.status = false
                res.message = "Cập nhật thất bại"
            }
        })
        return res;
    }


    const onCreateBank = async (): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: undefined
        }

        let params = { ...dataCreateBank, object_type: 2, is_default: 1, object_id: companyId }
        let resApi = await CompanyAPI.createBankAccount(params)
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

    const onUpdateIndustryCompanyDetail = async () => {
        const res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: undefined
        }
        const param = {}
        let resApi = await CompanyAPI.updateIndustry(companyId, param)
        if (resApi.Status) {
            await getDetailCompany();
            res.status = true
            res.message = resApi.Message
        } else {
            res.status = false
            res.message = resApi.Message
        }
        return res;
    }

    const getDebtCompany = async () => {
        const resApi = await CompanyAPI.getDebtCompany(companyId)
        if (resApi.Status) {
            setDataDebtCompanyDetail(resApi.Data.data)
        }

    }

    useEffect(() => {
        getDetailCompany();
        getListBankAccount();
        getListDetailCompanyContract();
        getDebtCompany();
    }, [])


    const value = {
        companyId,
        dataDetail,
        dataUpdateCompany,
        setDataUpdateCompany,
        dataBankAccount,
        dataCompanyDetailOrder,
        dataCompanyDetailContract,
        dataCompanyDetailSumary,
        dataCompanyDetailContactPoint,
        onUpdateCompany,
        onValidate,
        dataCreateBank,
        setDataCreateBank,
        onValidateFormCreateBank,
        onCreateBank,
        getItemUpdateBankAccount,
        isUpdateBankAccount,
        setIsUpdateBankAccount,
        onUpdateBankAccount,
        onDeleteBankAccount,
        onUpdateIndustryCompanyDetail,
        dataDebtCompanyDetail,
        onResetFormBankAccount
    }
    return <CompanyDetailContext.Provider value={value}>
        {children}
    </CompanyDetailContext.Provider>
})
export { CompanyDetailProvider };
// export { ContractDetailsProvider };


