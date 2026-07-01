import { observer } from "mobx-react";
import React, { useContext, useState } from "react";
import { validatePhoneNumber } from "../../../based/common";
import { CompanyAPI } from "../../../based/servers";
import { ResponseUseCase } from "../../../models";
import { CreateCompanyModel } from "../../../models/create-company-model";

export type CreateCompanyContextType = {
    data: CreateCompanyModel;
    setData: (value: CreateCompanyModel) => void;
    onClear: () => void
    onCreate: () => Promise<ResponseUseCase<any>>;
    onValidate: () => Promise<any>;
}
export const CreateCompanyContext = React.createContext<CreateCompanyContextType>({
    data: new CreateCompanyModel(),
    setData: (value: CreateCompanyModel) => { throw "" },
    onClear: () => { },
    onCreate: () => new Promise(() => { }),
    onValidate: () => new Promise(() => { })
});
export function useCreateCompanyContext(): CreateCompanyContextType {
    return useContext(CreateCompanyContext)
}

interface IProps {
    children: React.ReactNode;
}

export const CreateCompanyProvider = observer(({ children }: IProps) => {
    const zoomUsValue = useProviderCreateCompanyContext()

    return <CreateCompanyContext.Provider value={zoomUsValue}>{children}</CreateCompanyContext.Provider>
})

const useProviderCreateCompanyContext = (): CreateCompanyContextType => {
    // const { filter, itemUpdate, setItemUpdate, setCreateOrUpdate, isCreateOrUpdate } = useManagementCompanyContext()
    const [data, setData] = useState<CreateCompanyModel>(new CreateCompanyModel())

    const onClear = () => {
        setData(new CreateCompanyModel())
    }

    

    const onValidate = async () => {
        data.errorName = undefined
        data.errorEmail = undefined
        data.errorTaxCode = undefined
        data.errorPhoneNumber = undefined
        data.errorProvince = undefined
        let isValid = true

        if (data.name == undefined || data.name == null) {
            isValid = false
            data.errorName = "error_company_name"
        }
        if (!data.email) {
            isValid = false
            data.errorEmail = "error_input_email"
        }
        if (data.email && !/^\w+([.-]?\w+)@\w+([.-]?\w+)(.\w{2,3})+$/.test(data.email)) {
            isValid = false
            data.errorEmail = "error_input_email2"
        }
        if (data.tax_code === undefined || data.tax_code === null) {
            isValid = false
            data.errorTaxCode = "error_tax_code"
        }
        if (!data.phone_number) {
            isValid = false
            data.errorPhoneNumber = "error_input_phone_number"
        }
        if (data.phone_number && !validatePhoneNumber(data.phone_number)) {
            isValid = false
            data.errorPhoneNumber = "error_input_phone_number2"
        }
        if (data.province === undefined || data.province === null) {
            isValid = false
            data.errorProvince = "error_input_province"
        }

        return isValid
    }

    const onCreate = async (): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: undefined
        }
        let params = {
            ...data,
            image_ids: data.image_ids?.map(x => x.id),
            // operating_day: moment(data.operating_day).format('YYYY-MM-DD'),
            phone_number: data.phone_number,
            is_active: 1
        }
        let resApi = await CompanyAPI.postCompany(params)
        if (resApi.Status) {
            res.status = true
            res.message = resApi.Message
            onClear()
        } else {
            res.status = false
            res.message = resApi.Message
        }
        return res
    }

    return {
        data: data,
        setData: setData,
        onClear: onClear,
        onCreate: onCreate,
        onValidate: onValidate
    }
}