
import { makeObservable, observable } from 'mobx';
import { observer } from 'mobx-react';
import moment from 'moment';
import * as React from 'react';
import { IBaseContextType, IContextFilter, useBaseContextProvider } from '../../../based/context';
import { CompanyDetailContactPointModel } from '../../../models';
import { CompanyDetailUseCase } from '../usecase';
export class CompanyDetailContactPointFilterType extends IContextFilter {
    @observable start?: string = moment().startOf('week').format('YYYY-MM-DD');
    @observable end?: string = moment().endOf('week').format('YYYY-MM-DD');
    constructor() {
        super();
        makeObservable(this);
    }
};


export class CompanyDetailContactPointContextType extends IBaseContextType<CompanyDetailContactPointModel, CompanyDetailContactPointFilterType> {
};

export const CompanyDetailContactPointContext = React.createContext<CompanyDetailContactPointContextType | null>(null);

interface IProviderProps {
    children: React.ReactNode,
    object_type: number,
    object_id: number

}

const CompanyDetailContactPointProvider = observer(({ children, object_id, object_type }: IProviderProps) => {
    const context = useBaseContextProvider<CompanyDetailContactPointFilterType, CompanyDetailContactPointModel>(
        new CompanyDetailContactPointFilterType(),
        request
    );

    React.useMemo(() => {
        context.onRefresh();
    }, [])

    async function request(
        filter: CompanyDetailContactPointFilterType,
        index: number,
        pageSize: number,
    ): Promise<{ count: number, list: CompanyDetailContactPointModel[], offset: number }> {
        const uc = new CompanyDetailUseCase();
        const rs =  await uc.fetchContactPointInternal({
            ...filter,
        }, index, pageSize, object_type, object_id)
        return rs; 
    }



    return <CompanyDetailContactPointContext.Provider value={{
        ...context,
    }}>
        {children}
    </CompanyDetailContactPointContext.Provider >
})
export { CompanyDetailContactPointProvider };

