
import { makeObservable, observable } from 'mobx';
import { observer } from 'mobx-react';
import * as React from 'react';
import { StatusSortBill } from '../../../based/assets';
import { IBaseContextType, IContextFilter, useBaseContextProvider } from '../../../based/context';
import { PROJECT_SURVEY_SCREEN, PROJECT_SURVEY_STATUS } from '../../../based/servers';
import { IUser, ProjectSurveyModel } from '../../../models';
import { ProjectSurveyUseCase } from '../usecase';
import { useManagementProjectSurveyContext } from './management-project-survey-context';

export class ProjectSurveyFilterType extends IContextFilter {
    @observable sort: string = '-' + StatusSortBill.created_at;
    @observable status: PROJECT_SURVEY_STATUS[] = [];
    @observable screen: PROJECT_SURVEY_SCREEN = PROJECT_SURVEY_SCREEN.DUE_SOON;
    constructor() {
        super();
        makeObservable(this);
    }
    @observable users_created?: IUser[]
};

export class ProjectSurveyContextType extends IBaseContextType<ProjectSurveyModel, ProjectSurveyFilterType> {
    itemView?: boolean;
    setItemView!: (value: boolean) => void;
};

export const ProjectSurveyContext = React.createContext<ProjectSurveyContextType | null>(null);

interface IProviderProps {
    children: React.ReactNode,
    tab: PROJECT_SURVEY_SCREEN
}

export const useProjectSurveyContext = (): ProjectSurveyContextType => {
    return React.useContext(ProjectSurveyContext) as ProjectSurveyContextType;
}

const ProjectSurveyProvider = observer(({ children, tab }: IProviderProps) => {
    const context = useBaseContextProvider<ProjectSurveyFilterType, ProjectSurveyModel>(new ProjectSurveyFilterType(), request);
    const { isRefreshing, tabActive } = useManagementProjectSurveyContext();
    const [itemView, setItemView] = React.useState(false);
    React.useEffect(() => {
        if (isRefreshing) {
            context.onRefresh()
        }
    }, [isRefreshing])

    React.useEffect(() => {
        context.onRefresh()
    }, [tabActive])

    async function request(filter: ProjectSurveyFilterType, index: number, pageSize: number): Promise<{ count: number, list: ProjectSurveyModel[], offset: number }> {

        // filter[StatusSortBill.payment_duedate] = `${contextManager.filter?.start}${String(",")}${contextManager.filter?.end}`

        filter.screen = tab;
        const uc = new ProjectSurveyUseCase();
        return await uc.fetchInternal({
            ...filter,
        }, index, pageSize);
    }

    return <ProjectSurveyContext.Provider value={{
        ...context,
        itemView,
        setItemView
    }}>
        {children}
    </ProjectSurveyContext.Provider >
})
export { ProjectSurveyProvider };

