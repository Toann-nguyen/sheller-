
import { makeObservable } from 'mobx';
import { observer } from 'mobx-react';
import * as React from 'react';
import { IBaseContextType, IContextFilter, useBaseContextProvider } from '../../../based/context';
import { CompanyDetailTransactionModel } from '../../../models';
import { CompanyDetailUseCase } from '../usecase';
export class CompanyDetailTransactionFilterType extends IContextFilter {
    constructor() {
        super();
        makeObservable(this);
    }
};


export class CompanyDetailTransactionContextType extends IBaseContextType<CompanyDetailTransactionModel, CompanyDetailTransactionFilterType> {
};

export const CompanyDetailTransactionContext = React.createContext<CompanyDetailTransactionContextType | null>(null);

interface IProviderProps {
    children: React.ReactNode,
    object_type: number,
    object_id: number

}

const CompanyDetailTransactionProvider = observer(({ children, object_id, object_type }: IProviderProps) => {
    const context = useBaseContextProvider<CompanyDetailTransactionFilterType, CompanyDetailTransactionModel>(
        new CompanyDetailTransactionFilterType(),
        request);

    React.useMemo(() => {
        context.onRefresh();
    }, [])

    async function request(
        filter: CompanyDetailTransactionFilterType,
        index: number,
        pageSize: number,
    ): Promise<{ count: number, list: CompanyDetailTransactionModel[], offset: number }> {
        const uc = new CompanyDetailUseCase();
        return await uc.fetchTransactionInternal({
            ...filter,
        }, index, pageSize, object_type, object_id); // Pass the object_type argument
    }



    return <CompanyDetailTransactionContext.Provider value={{
        ...context,
    }}>
        {children}
    </CompanyDetailTransactionContext.Provider >
})
export { CompanyDetailTransactionProvider };

