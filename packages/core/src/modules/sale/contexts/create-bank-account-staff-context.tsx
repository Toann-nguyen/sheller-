import { makeAutoObservable, observable } from 'mobx';
import { observer } from 'mobx-react';
import { createContext, useContext, useState } from 'react';
import { AccountingAPI } from '../../../based/servers';
import { BanksModel, ResponseUseCase } from '../../../models';

type CreateBankAccountType = {
    data: DataBankAccountModel;
    onSubmit: () => Promise<any>;
    onClear: () => void
}

export class DataBankAccountModel {
    @observable bank_id?: number;
    @observable bank_name?: string;
    @observable bank_code?: string;
    @observable bank_bin?: string;
    @observable bank_short_name?: string;
    @observable bank_logo?: string;
    @observable bank_transfer_supported?: number;
    @observable bank_lookup_supported?: number;
    @observable account_number?: string;
    @observable account_name?: string;
    @observable account_type?: number;
    @observable note?: string;
    @observable is_default?: boolean;
    @observable object_type?: number;
    @observable object_id?: number;
    @observable banks?: BanksModel;
    @observable is_active?: number;
    constructor() {
        makeAutoObservable(this)
    }
}

export const CreateBankAccountStaff = createContext<CreateBankAccountType>({
    data: new DataBankAccountModel(),
    onClear: () => { },
    onSubmit: () => new Promise<any>(() => { }),
})

interface IProps {
    children: React.ReactNode
    object_type?: number;
    object_id?: number;
}

export const CreateBankAccountProvider = observer(({ children, object_type, object_id }: IProps) => {
    const zoomUsValue = useCreateBankAccountProviderContext(object_type, object_id)
    return (
        <CreateBankAccountStaff.Provider value={zoomUsValue}>{children}</CreateBankAccountStaff.Provider>
    )
})

export function useCreateBankAccountStaff(): CreateBankAccountType {
    return useContext(CreateBankAccountStaff)
}

function useCreateBankAccountProviderContext(object_type, object_id): CreateBankAccountType {
    const [data, setData] = useState<DataBankAccountModel>(new DataBankAccountModel())
    const onClear = () => {
        setData(new DataBankAccountModel())
    }
    const onSubmit = async (): Promise<any> => {

        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: undefined
        }
        let param = {
            ...data,
            bank_id: data?.banks?.id,
            bank_name: data?.banks?.name,
            bank_code: data?.banks?.code,
            bank_bin: data?.banks?.bin,
            bank_short_name: data?.banks?.shortName,
            bank_logo: data?.banks?.logo,
            bank_transfer_supported: data?.banks?.transferSupported,
            bank_lookup_supported: data?.banks?.lookupSupported,

            account_type: 1,
            object_type: object_type,
            object_id: object_id
        }
        let resApi = await AccountingAPI.createBankAccount(param);
        if (resApi.Status) {
            res.status = true;
            onClear()
            return res;
        }
        res.message = resApi.Message;
        return res;
    }


    return {
        onClear: onClear,
        data: data,
        onSubmit: onSubmit,
    }
}