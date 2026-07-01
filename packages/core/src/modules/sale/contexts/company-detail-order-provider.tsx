
import { makeObservable } from 'mobx';
import { observer } from 'mobx-react';
import * as React from 'react';
import { IBaseContextType, IContextFilter, useBaseContextProvider } from '../../../based/context';
import { CompanyDetailOrderModel } from '../../../models';
import { CompanyDetailUseCase } from '../usecase';
export class CompanyDetailOrderFilterType extends IContextFilter {
    constructor() {
        super();
        makeObservable(this);
    }
};


export class CompanyDetailOrderContextType extends IBaseContextType<CompanyDetailOrderModel, CompanyDetailOrderFilterType> {
};

export const CompanyDetailOrderContext = React.createContext<CompanyDetailOrderContextType | null>(null);

interface IProviderProps {
    children: React.ReactNode,
    object_type: number,
    object_id: number

}

const CompanyDetailOrderProvider = observer(({ children, object_id, object_type }: IProviderProps) => {
    const context = useBaseContextProvider<CompanyDetailOrderFilterType, CompanyDetailOrderModel>(
        new CompanyDetailOrderFilterType(),
        request
    );

    React.useMemo(() => {
        context.onRefresh();
    }, [])

    async function request(
        filter: CompanyDetailOrderFilterType,
        index: number,
        pageSize: number,
    ): Promise<{ count: number, list: CompanyDetailOrderModel[], offset: number }> {
        const uc = new CompanyDetailUseCase();
        const rs = await uc.fetchOrderInternal({
            ...filter,
            object_type,
            object_id
        }, index, pageSize,)
        return rs;
    }

    return <CompanyDetailOrderContext.Provider value={{
        ...context,
    }}>
        {children}
    </CompanyDetailOrderContext.Provider >
})
export { CompanyDetailOrderProvider };

