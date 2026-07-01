

import { observer } from "mobx-react";
import { createContext, useContext, useState } from "react";
import { BankAccountAPI, CompanyAPI } from "../../../based/servers";
import { CreateAccountAgencyModel, ResponseUseCase, SEND_STATUS_CODE } from "../../../models";
import { OBJECT_TYPE_BANK_ACCOUNT } from "../../../models/bank-account-model";

interface IProps {
    children?: React.ReactNode;
}

export type CreateAccountAgencyContextType = {
    data: CreateAccountAgencyModel;
    clearData: () => void;
    onValidate: () => boolean;
    onSubmit?: () => Promise<any>;
    onSendOresId: () => void;
    onSendCode?: (code: string) => void;
    getDetailCompany: (id) => Promise<ResponseUseCase<any>>;
    getListBankAccount: (id, type) => Promise<ResponseUseCase<any>>;
    handleResendCode: () => void;
    priceTarget: number;
    setPriceTarget: (value: number) => void;
}

export const CreateAccountAgencyContext = createContext<CreateAccountAgencyContextType>({
    data: new CreateAccountAgencyModel(),
    clearData: () => { },
    onValidate: () => { return false },
    onSubmit: () => new Promise<any>(() => { }),
    onSendOresId: () => { },
    onSendCode: (code: string) => { },
    getDetailCompany: (id) => new Promise(() => { }),
    getListBankAccount: (id, type: OBJECT_TYPE_BANK_ACCOUNT) => new Promise(() => { }),
    handleResendCode: () => { },
    priceTarget: 0,
    setPriceTarget: (value: number) => { },
})

export const useCreateAccountAgencyContext = () => {
    return useContext(CreateAccountAgencyContext);
}

export const CreateAccountAgencyContextProvider = observer(({ children }: IProps) => {
    const [data, setData] = useState<CreateAccountAgencyModel>(new CreateAccountAgencyModel());
    const clearData = () => {
        setData(new CreateAccountAgencyModel());
        data.setIsSubmitting(false);
        data.setSendStatus(null);
        data.setIsSendOresId(false);
        data.setStep(1);
    }


    const onValidate = () => {
        let isValid = true;

        if (data.user_type == undefined) {
            isValid = false;
            data.err_user_type = "please_select_contact";
        }
        if (data.level_agency == undefined) {
            isValid = false;
            data.err_level_agent = "please_select_level_agent";
        }

        if ((data.area_activity?.length ?? 0) == 0) {
            isValid = false;
            data.err_area_activity = "please_select_area_activity";
        }
        if (data.policy_distribution == undefined) {
            isValid = false;
            data.err_policy_agent = "please_select_policy_agent";
        }

        if (!data.apply_end_date && !data.is_apply_date_undefined) {
            isValid = false;
            data.err_apply_date = "please_select_apply_date";
        }
        if (!data.account) {
            isValid = false;
            data.err_account = "please_enter_account";
        }
        if (!data.password) {
            isValid = false;
            data.err_password = "please_enter_password";
        }

        return isValid; // Placeholder for actual validation logic
    }


    const onSubmit = async (): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: undefined
        }

        console.log('data', data);
        // Placeholder for actual API call logic
        return {
            status: false,
            data: undefined,
            message: "API call failed",
        };
    }
    // setime out 1-2s giả call api

    const onSendOresId = async () => {
        try {
            //  const result = await api.sendOresId(data.distributor_become?.id);

            setTimeout(() => {
                const result = true; // Placeholder cho kết quả từ API
                if (result) {
                    data.setIsSendOresId(true);
                } else {
                    data.setIsSendOresId(false);
                }
            }, 3000);
        } catch (error) {
            data.setIsSendOresId(false);
        }
    }

    const onSendCode = async (code: string) => {
        try {
            // const result = await api.sendOresId(data.inforCompany?.id);

            setTimeout(() => {
                const result: number = 400; // Placeholder cho kết quả từ API
                if (result == 200) {
                    data.setSendStatus(SEND_STATUS_CODE.SUCCESS)
                } else if (result == 400) {
                    data.setSendStatus(SEND_STATUS_CODE.ERROR)
                } else if (result == 403) {
                    data.setSendStatus(SEND_STATUS_CODE.WROND_CODE)
                }
            }, 3000);
        } catch (error) {
            data.setSendStatus(SEND_STATUS_CODE.ERROR);
        }
    }

    const handleResendCode = () => {
        data.setSendStatus(null);
        data.setIsSubmitting(true);
        onSendOresId(); // Gọi hàm để gửi lại mã OTP
    };



    const getDetailCompany = async (id) => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }

        let resApi = await CompanyAPI.detailCompany(id);
        if (resApi.Status) {
            res.status = true
            res.data = resApi.Data.data
        }
        return res
    }

    const getListBankAccount = async (id, type) => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }

        let param = {
            "object_id": id,
            "object_type": type
        }

        let resApi = await BankAccountAPI.listBankAccount(param);
        if (resApi.Status) {
            res.status = true
            res.data = resApi.Data.data
        }
        return res
    }


    const setPriceTarget = (id: number) => {
        data.priceTarget = id;
    }



    return <CreateAccountAgencyContext.Provider value={{
        data,
        clearData,
        onValidate,
        onSendOresId,
        onSubmit,
        onSendCode,
        getDetailCompany,
        getListBankAccount,
        handleResendCode,
        priceTarget: data.priceTarget,
        setPriceTarget,

    }}>
        {children}
    </CreateAccountAgencyContext.Provider>
});