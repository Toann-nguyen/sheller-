
import { makeObservable, observable } from 'mobx';
import { observer } from 'mobx-react';
import * as React from 'react';
import { StatusCompany } from '../../../based/assets';
import { IBaseContextType, IContextFilter, useBaseContextProvider } from '../../../based/context';
import { COMPANIES_STATUS, CompanyModel } from '../../../models';
import { CompanyUseCase } from '../usecase/company-usecase';

interface IProvince {
    id: number;
    name: string;
    province_gso_id: number;
}
export class CompaniesFilterType extends IContextFilter {
    // @observable type: StatusSortrOrderProcess = StatusSortrOrderProcess.created_at;
    @observable is_active: COMPANIES_STATUS[] = [
        COMPANIES_STATUS.ACTIVE,
        COMPANIES_STATUS.IN_ACTIVE,
    ]
    @observable sort?: string = '+' + StatusCompany.name;
    @observable province?: IProvince[] = [];
    @observable province_gso_id?: string = undefined
    constructor() {
        super();
        makeObservable(this);
    }
};


export class CompanyContextType extends IBaseContextType<CompanyModel, CompaniesFilterType> {
    onDeleteCompany?: ((id: number) => Promise<any>) | undefined;
};

export const CompanyContext = React.createContext<CompanyContextType | null>(null);

interface IProviderProps {
    children: React.ReactNode,

}

const CompanyProvider = observer(({ children }: IProviderProps) => {
    const context = useBaseContextProvider<CompaniesFilterType, CompanyModel>(
        new CompaniesFilterType(),
        request,
    );

    React.useMemo(() => {
        context.onRefresh();
    }, [])

    async function request(
        filter: CompaniesFilterType,
        index: number,
        pageSize: number
    ): Promise<{ count: number, list: CompanyModel[], offset: number }> {
        const uc = new CompanyUseCase();
        return await uc.fetchInternal({
            ...filter,
        }, index, pageSize);
    }

    return <CompanyContext.Provider value={{
        ...context
    }}>
        {children}
    </CompanyContext.Provider >
})
export { CompanyProvider };

