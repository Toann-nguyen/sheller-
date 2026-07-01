
import { makeObservable, observable } from 'mobx';
import { observer } from 'mobx-react';
import * as React from 'react';
import { StatusSortBill } from '../../../../based/assets';
import { IBaseContextType, IContextFilter, useBaseContextProvider } from '../../../../based/context';
import { PROJECT_REAL_ESTATE_STATUS, PROPS_PROPERTIES_SCREEN } from '../../../../based/servers';
import { IUser, ProjectRealEstateModel, } from '../../../../models';
import { ProjectRealEstateCase } from '../../usecase';
import { useManagementPropsPropertiesContext } from './management-props-properties-context';

export class PropsPropertiesFilterType extends IContextFilter {
    @observable sort: string = '-' + StatusSortBill.created_at;
    @observable status?: PROJECT_REAL_ESTATE_STATUS
    @observable category_id?: number;
    @observable users_created?: IUser[]
    constructor() {
        super();
        makeObservable(this);
    }
};

export class PropsPropertiesContextType extends IBaseContextType<ProjectRealEstateModel, PropsPropertiesFilterType> {
    itemView?: boolean;
    setItemView!: (value: boolean) => void;
};

export const PropsPropertiesContext = React.createContext<PropsPropertiesContextType | null>(null);

interface IProviderProps {
    children: React.ReactNode,
    tab: PROPS_PROPERTIES_SCREEN
}

export const usePropsPropertiesContext = (): PropsPropertiesContextType => {
    return React.useContext(PropsPropertiesContext) as PropsPropertiesContextType;
}

const PropsPropertiesProvider = observer(({ children, tab }: IProviderProps) => {
    const context = useBaseContextProvider<PropsPropertiesFilterType, ProjectRealEstateModel>(new PropsPropertiesFilterType(), request);
    const { isRefreshing, tabActive } = useManagementPropsPropertiesContext();
    const [itemView, setItemView] = React.useState(false);

    React.useEffect(() => {
        if (isRefreshing) {
            context.onRefresh()
        }
    }, [isRefreshing])

    React.useEffect(() => {
        context.onRefresh()
    }, [tabActive])


    async function request(filter: PropsPropertiesFilterType, index: number, pageSize: number): Promise<{ count: number, list: ProjectRealEstateModel[], offset: number }> {

        // filter[StatusSortBill.payment_duedate] = `${contextManager.filter?.start}${String(",")}${contextManager.filter?.end}`
        const uc = new ProjectRealEstateCase();
        return await uc.fetchInternal({
            ...filter,
        }, index, pageSize);
    }

    return <PropsPropertiesContext.Provider value={{
        ...context,
        itemView,
        setItemView
    }}>
        {children}
    </PropsPropertiesContext.Provider >
})
export { PropsPropertiesProvider };

