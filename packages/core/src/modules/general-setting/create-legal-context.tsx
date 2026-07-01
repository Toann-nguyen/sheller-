import { observer } from "mobx-react";
import React, { useContext, useEffect, useState } from "react";

import { AddvanceSettingAPI } from "../../based/servers";
import { LegalModel, ResponseUseCase } from "../../models";
import { useCoreStores } from "../../stores";

export type CreateLegalContextType = {
    data: LegalModel;
    setData: (value: LegalModel) => void;
    onClear: () => void
    onUpdate: () => Promise<ResponseUseCase<any>>;
    onValidate: () => Promise<any>;
}
export const CreateLegalContext = React.createContext<CreateLegalContextType>({
    data: new LegalModel(),
    setData: (value: LegalModel) => { throw "" },
    onClear: () => { },
    onUpdate: () => new Promise(() => { }),
    onValidate: () => new Promise(() => { })
});
export function useCreateLegalContext(): CreateLegalContextType {
    return useContext(CreateLegalContext)
}

interface IProps {
    children: React.ReactNode;
}

export const CreateLegalProvider = observer(({ children }: IProps) => {
    const zoomUsValue = useProviderCreateLegalContext()

    return <CreateLegalContext.Provider value={zoomUsValue}>{children}</CreateLegalContext.Provider>
})

const useProviderCreateLegalContext = (): CreateLegalContextType => {
    // const { filter, itemUpdate, setItemUpdate, setCreateOrUpdate, isCreateOrUpdate } = useManagementCompanyContext()
    const [data, setData] = useState<LegalModel>(new LegalModel())
    const { cacheStore } = useCoreStores();

    const onClear = () => {
        Object.assign(data, new LegalModel())
    }

    useEffect(() => {
        Object.assign(data, cacheStore.infoCompany);
    }, [])

    const onValidate = async () => {
        data.errorGlobalName = undefined
        data.errorEmail = undefined
        data.errorTaxCode = undefined
        data.errorPhoneNumber = undefined
        data.errorProvince = undefined
        let isValid = true

        if (!data.global_name) {
            isValid = false
            data.errorGlobalName = "error_global_name"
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
        if (data.phone_number && !/(03|05|07|08|09|01[2|6|8|9])+([0-9]{8})\b/.test(data.phone_number)) {
            isValid = false
            data.errorPhoneNumber = "error_input_phone_number2"
        }
        if (data.province === undefined || data.province === null) {
            isValid = false
            data.errorProvince = "error_input_province"
        }

        return isValid
    }

    const onUpdate = async (): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: undefined
        }

        // const {...}
        let params = data
        let resApi = await AddvanceSettingAPI.updateLegalRepresentative(params)
        if (resApi.Status) {
            res.status = true
            res.message = resApi.Message
            await cacheStore.getInfoCompany()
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
        onUpdate: onUpdate,
        onValidate: onValidate
    }
}