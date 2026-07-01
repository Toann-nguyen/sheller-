import { observer } from 'mobx-react';
import React, { useContext, useState } from 'react';
import "reflect-metadata";
import { AddIndividualModel } from 'src/model/add-invidual-modal';
import { SetupAPI } from 'src/server-api/api/setup.api';


export type AddInvidualContextType = {
    data: AddIndividualModel;
    onSubmitData?: (() => Promise<any>);
    address?: any;
    setAddress: (value) => void
}

export const AddInvidualContext = React.createContext<AddInvidualContextType>({
    data: new AddIndividualModel(),
    address: undefined,
    setAddress: () => { },
    onSubmitData: () => new Promise<any>(() => { }),
})

export function useAddInvidualContext(): AddInvidualContextType {
    return useContext(AddInvidualContext)
}

interface IProps {
    children: React.ReactNode
}

export const AddInvidualProvider = observer(({ children }: IProps) => {
    const zoomUsValue = useProviderAddInvidualContext()
    return <AddInvidualContext.Provider value={zoomUsValue}>{children}</AddInvidualContext.Provider>
})


function useProviderAddInvidualContext(): AddInvidualContextType {
    const [data, setData] = useState<AddIndividualModel>(new AddIndividualModel())
    const [address, setAddress] = React.useState<any>();



    const validatePhone = (input: string) => {
        return /^(0\d{9})$/.test(input) && input.length === 10;

    };
    const isCheckAddress = () => {
        let isCheck = true;

        if (!data.name) {
            isCheck = false
            data.error_name = true
        } else {
            data.error_name = false
        }
        if (!data.address?.district || !data.address.province || !data.address.ward) {
            isCheck = false
            data.error_address = true
        } else {
            data.error_address = false
        }
        if (!validatePhone(data.phone!)) {
            isCheck = false
            data.err_phone = true
        } else {
            data.err_phone = false
        }

        return isCheck
    }
    const onSubmitData = async () => {
        if (!isCheckAddress()) return;
        let params = {
            name: data.name,
            province_gso_id: data.address?.province!.id,
            district_gso_id: data.address?.district!.id,
            ward_gso_id: data.address?.ward!.id,
            address: data.address?.address,
            phone: data.phone,
        }
        let res = await SetupAPI.postCompany(params);
        if (res.Status) {
            setData(new AddIndividualModel())
        }
        return res;
    }

    return {
        data: data,
        onSubmitData,
        address,
        setAddress,

    }
}
