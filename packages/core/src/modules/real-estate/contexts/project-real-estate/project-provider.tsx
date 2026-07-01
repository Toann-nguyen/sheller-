
import { makeObservable, observable } from 'mobx';
import { observer } from 'mobx-react';
import * as React from 'react';
import { StatusSortBill } from '../../../../based/assets';
import { IBaseContextType, IContextFilter, useBaseContextProvider } from '../../../../based/context';
import { PROJECT_REAL_ESTATE_STATUS, UserAPI } from '../../../../based/servers';
import { ProjectRealEstateModel, PropCompanyModel } from '../../../../models';
import { ProjectRealEstateCase } from '../../usecase';
import { useManagementProjectRealEstateContext } from './management-project-context';

export class ProjectRealEstateFilterType extends IContextFilter {
    @observable sort: string = '-' + StatusSortBill.created_at;
    @observable status: PROJECT_REAL_ESTATE_STATUS[] = [PROJECT_REAL_ESTATE_STATUS.NEW, PROJECT_REAL_ESTATE_STATUS.SURVEYED]
    @observable category_ids: number[] = [];
    @observable investor: PropCompanyModel[] = []
    @observable investor_ids: number[] = []
    constructor() {
        super();
        makeObservable(this);
    }
};

export class ProjectRealEstateContextType extends IBaseContextType<ProjectRealEstateModel, ProjectRealEstateFilterType> {
    itemView?: boolean;
    setItemView!: (value: boolean) => void;
};

export const ProjectRealEstateContext = React.createContext<ProjectRealEstateContextType | null>(null);

interface IProviderProps {
    children: React.ReactNode,
    status: PROJECT_REAL_ESTATE_STATUS
}

export const useProjectRealEstateContext = (): ProjectRealEstateContextType => {
    return React.useContext(ProjectRealEstateContext) as ProjectRealEstateContextType;
}

const ProjectRealEstateProvider = observer(({ children, status }: IProviderProps) => {
    const context = useBaseContextProvider<ProjectRealEstateFilterType, ProjectRealEstateModel>(new ProjectRealEstateFilterType(), request);
    const { isRefreshing, tabActive } = useManagementProjectRealEstateContext();
    const [itemView, setItemView] = React.useState(false);

    React.useEffect(() => {
        if (isRefreshing) {
            context.onRefresh()
        }
    }, [isRefreshing])

    React.useEffect(() => {
        context.onRefresh()
    }, [tabActive])

    React.useEffect(() => {
        mappingData(context.data)
    }, [context.data])

    const mappingData = async (data: ProjectRealEstateModel[]) => {
        let listUsserIds: any = []
        data.forEach(el => {
            el.project_managers?.forEach(approval => {
                listUsserIds.push(approval.id)
            })
        })

        let res = await UserAPI.getUser({ id: listUsserIds.join(',') })
        if (res.Status) {
            data.map(el => {
                el.project_managers?.map(approval => {
                    let user = res.Data.data.find((user: any) => user.id == approval.id)
                    if (user) {
                        approval.email = user.email
                        approval.roles = user.roles
                    }
                })
            })
        }
        return data
    }


    async function request(filter: ProjectRealEstateFilterType, index: number, pageSize: number): Promise<{ count: number, list: ProjectRealEstateModel[], offset: number }> {

        // filter[StatusSortBill.payment_duedate] = `${contextManager.filter?.start}${String(",")}${contextManager.filter?.end}`

        const uc = new ProjectRealEstateCase();
        return await uc.fetchInternal({
            ...filter,
        }, index, pageSize);
    }

    return <ProjectRealEstateContext.Provider value={{
        ...context,
        itemView,
        setItemView
    }}>
        {children}
    </ProjectRealEstateContext.Provider >
})
export { ProjectRealEstateProvider };

