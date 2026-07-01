
import { makeObservable } from 'mobx';
import { observer } from 'mobx-react';
import * as React from 'react';
import { IBaseContextType, IContextFilter, useBaseContextProvider } from '../../../based/context';
import { CompanyAPI } from '../../../based/servers';
import { QuotePriceModel, ResponseUseCase } from '../../../models';
import { ListCompanyQuotePriceProvider } from '../provider';
import { CompanyDetailUseCase } from '../usecase';
export class CompanyDetailQuotePriceFilterType extends IContextFilter {
    constructor() {
        super();
        makeObservable(this);
    }
};


export class CompanyDetailQuotePriceContextType extends IBaseContextType<QuotePriceModel, CompanyDetailQuotePriceFilterType> {
    onCreateQuotePriceCompany!: (quote_id: number) => Promise<ResponseUseCase<any>>;
    onDeleteQuotePriceCompany!: (quote_id: number) => Promise<ResponseUseCase<any>>;
};

export const CompanyDetailQuotePriceContext = React.createContext<CompanyDetailQuotePriceContextType | null>(null);

interface IProviderProps {
    children: React.ReactNode,
    object_type: number,
    object_id: number

}

const CompanyDetailQuotePriceProvider = observer(({ children, object_id, object_type }: IProviderProps) => {
    const context = useBaseContextProvider<CompanyDetailQuotePriceFilterType, QuotePriceModel>(
        new CompanyDetailQuotePriceFilterType(),
        request);

    React.useMemo(() => {
        context.onRefresh();
    }, [])

    let provider = React.useMemo(() => {
        let p = new ListCompanyQuotePriceProvider();
        p.setFilter({
            idCompany: object_id,
            get_by_contact_point: 1
            // status: CONTRACTS_STATUS.STILL_VALID
        })
        p.pageSize = 6;
        return p;
    }, [])

    async function request(
        filter: CompanyDetailQuotePriceFilterType,
        index: number,
        pageSize: number,
    ): Promise<{ count: number, list: QuotePriceModel[], offset: number }> {
        const uc = new CompanyDetailUseCase();
        return await uc.fetchQuotePriceInternal({
            ...filter,
        }, index, pageSize, object_type, object_id); // Pass the object_type argument
    }

    
    const onCreateQuotePriceCompany = async (quote_id): Promise<ResponseUseCase<any>> => {
        const param = {

        }
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: undefined
        }
        const resApi = await CompanyAPI.createCompanyDetailQuotePrice(object_id, quote_id, param)
        if (resApi.Status) {
            res.status = true
            res.message = resApi.Message
        } else {
            res.message = resApi.Message
            res.status = false
        }
        return res;
    }

    const onDeleteQuotePriceCompany = async (quote_id): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: undefined
        }
        const resApi = await CompanyAPI.deleteCompanyDetailQuotePrice(object_id, quote_id)
        if (resApi.Status) {
            res.status = true
            res.message = resApi.Message
            provider.refreshData()
            context.onRefresh()
        } else {
            res.message = resApi.Message
            res.status = false
        }
        return res;
    }




    return <CompanyDetailQuotePriceContext.Provider value={{
        ...context,
        onCreateQuotePriceCompany,
        onDeleteQuotePriceCompany
    }}>
        {children}
    </CompanyDetailQuotePriceContext.Provider >
})
export { CompanyDetailQuotePriceProvider };

