
import { makeObservable, observable } from 'mobx';
import { observer } from 'mobx-react';
import * as React from 'react';
import { StatusSortBill } from '../../../../based/assets';
import { IBaseContextType, IContextFilter, useBaseContextProvider } from '../../../../based/context';
import { PropsMarketModel } from '../../../../models';
import { ProjectSurveyUseCase } from '../../usecase';

export class PropsMarketFilterType extends IContextFilter {
    @observable sort: string = '-' + StatusSortBill.created_at;
    constructor() {
        super();
        makeObservable(this);
    }
};

export class PropsMarketContextType extends IBaseContextType<PropsMarketModel, PropsMarketFilterType> {
    itemView?: boolean;
    setItemView!: (value: boolean) => void;
    isShowFilterSidebar?: boolean;
    setShowFilterSidebar!: (value: boolean) => void;
};

export const PropsMarketContext = React.createContext<PropsMarketContextType | null>(null);

interface IProviderProps {
    children: React.ReactNode,
}

export const usePropsMarketContext = (): PropsMarketContextType => {
    return React.useContext(PropsMarketContext) as PropsMarketContextType;
}

const PropsMarketProvider = observer(({ children }: IProviderProps) => {
    const context = useBaseContextProvider<PropsMarketFilterType, PropsMarketModel>(new PropsMarketFilterType(), request);
    const [itemView, setItemView] = React.useState(false);
    const [isShowFilterSidebar, setShowFilterSidebar] = React.useState(false);
    React.useEffect(() => {
        context.onRefresh()
    }, [])

    async function request(filter: PropsMarketFilterType, index: number, pageSize: number): Promise<{ count: number, list: PropsMarketModel[], offset: number }> {

        // filter[StatusSortBill.payment_duedate] = `${contextManager.filter?.start}${String(",")}${contextManager.filter?.end}`

        const uc = new ProjectSurveyUseCase();
        return await uc.fetchInternal({
            ...filter,
        }, index, pageSize);
    }

    return <PropsMarketContext.Provider value={{
        ...context,
        itemView,
        setItemView,
        isShowFilterSidebar,
        setShowFilterSidebar
    }}>
        {children}
    </PropsMarketContext.Provider >
})
export { PropsMarketProvider };

