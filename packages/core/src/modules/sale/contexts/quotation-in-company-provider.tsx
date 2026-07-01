
import { makeObservable, observable } from 'mobx';
import { observer } from 'mobx-react';
import moment from 'moment';
import * as React from 'react';
import { IBaseContextType, IContextFilter, useBaseContextProvider } from '../../../based/context';
import { CompanyDetailOrderModel } from '../../../models';
import { CompanyDetailUseCase } from '../usecase';
export class CompanyDetailQuotationFilterType extends IContextFilter {
    @observable start?: string = moment().startOf('week').format('YYYY-MM-DD');
    @observable end?: string = moment().endOf('week').format('YYYY-MM-DD');
    constructor() {
        super();
        makeObservable(this);
    }
};


export class CompanyDetailQuotationContextType extends IBaseContextType<CompanyDetailOrderModel, CompanyDetailQuotationFilterType> {
};

export const CompanyDetailQuotationContext = React.createContext<CompanyDetailQuotationContextType | null>(null);

interface IProviderProps {
    children: React.ReactNode,
    object_type: number,
    object_id: number

}

const CompanyDetailQuotationProvider = observer(({ children, object_id, object_type }: IProviderProps) => {
    const context = useBaseContextProvider<CompanyDetailQuotationFilterType, CompanyDetailOrderModel>(
        new CompanyDetailQuotationFilterType(),
        request
    );

    React.useMemo(() => {
        context.onRefresh();
    }, [])

    async function request(
        filter: CompanyDetailQuotationFilterType,
        index: number,
        pageSize: number,
    ): Promise<{ count: number, list: CompanyDetailOrderModel[], offset: number }> {
        const uc = new CompanyDetailUseCase();
        const rs = await uc.fetchOrderInternal({
            ...filter,
            object_type, object_id
        }, index, pageSize,)
        return rs;
    }



    return <CompanyDetailQuotationContext.Provider value={{
        ...context,
    }}>
        {children}
    </CompanyDetailQuotationContext.Provider >
})
export { CompanyDetailQuotationProvider };

