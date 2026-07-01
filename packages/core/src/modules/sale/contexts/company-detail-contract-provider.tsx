
import { makeObservable } from 'mobx';
import { observer } from 'mobx-react';
import * as React from 'react';
import { IBaseContextType, IContextFilter, useBaseContextProvider } from '../../../based/context';
import { CompanyAPI } from '../../../based/servers';
import { CompanyDetailContractModel, ResponseUseCase } from '../../../models';
import { CompanyDetailUseCase } from '../usecase';
export class CompanyDetailContractFilterType extends IContextFilter {
    constructor() {
        super();
        makeObservable(this);
    }
};


export class CompanyDetailContractContextType extends IBaseContextType<CompanyDetailContractModel, CompanyDetailContractFilterType> {
    onCreateContractCompany?: ((id: number) => Promise<any>) | undefined;
    onDeleteContractCompany?: ((id: number) => Promise<any>) | undefined;
};

export const CompanyDetailContractContext = React.createContext<CompanyDetailContractContextType | null>(null);

interface IProviderProps {
    children: React.ReactNode,
    object_type: number,
    object_id: number

}

const CompanyDetailContractProvider = observer(({ children, object_id, object_type }: IProviderProps) => {
    const context = useBaseContextProvider<CompanyDetailContractFilterType, CompanyDetailContractModel>(
        new CompanyDetailContractFilterType(),
        request);

    React.useMemo(() => {
        context.onRefresh();
    }, [])

    async function request(
        filter: CompanyDetailContractFilterType,
        index: number,
        pageSize: number,
    ): Promise<{ count: number, list: CompanyDetailContractModel[], offset: number }> {
        const uc = new CompanyDetailUseCase();
        return await uc.fetchContractInternal({
            ...filter,
        }, index, pageSize, object_type, object_id); // Pass the object_type argument
    }


    const onCreateContractCompany = async (contract_id): Promise<ResponseUseCase<any>> => {
        const param = {

        }
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: undefined
        }
        const resApi = await CompanyAPI.createCompanyDetailContract(object_id, contract_id, param)
        if (resApi.Status) {
            res.status = true
            res.message = resApi.Message
        } else {
            res.message = resApi.Message
            res.status = false
        }
        return res;
    }

    const onDeleteContractCompany = async (contract_id): Promise<ResponseUseCase<any>> => {
        const param = {

        }
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: undefined
        }
        const resApi = await CompanyAPI.deleteCompanyDetailContract(object_id, contract_id)
        if (resApi.Status) {
            res.status = true
            res.message = resApi.Message
            context.onRefresh()
        } else {
            res.message = resApi.Message
            res.status = false
        }
        return res;
    }


    return <CompanyDetailContractContext.Provider value={{
        ...context,
        onCreateContractCompany,
        onDeleteContractCompany
    }}>
        {children}
    </CompanyDetailContractContext.Provider >
})
export { CompanyDetailContractProvider };

