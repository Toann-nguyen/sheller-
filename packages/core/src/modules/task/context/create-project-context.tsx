import { observer } from "mobx-react";
import React, { useContext, useState } from "react";
import { TaskAPI } from "../../../based/servers/api/task.api";
import { CreateProjectModel, ResponseUseCase } from "../../../models";

export type CreateProjectType = {
    data?: CreateProjectModel;
    onSubmit: () => Promise<ResponseUseCase<any>>;
}
export const CreateProject = React.createContext<CreateProjectType>({
    data: undefined,
    onSubmit: () => Promise.resolve(new ResponseUseCase()),
});
export function useCreateProjectContext(): CreateProjectType {
    return useContext(CreateProject)
}

interface IProps {
    children: React.ReactNode;
}

export const CreateProjectProvider = observer(({ children }: IProps) => {
    const value = useProviderCreateProject({})
    return <CreateProject.Provider value={value}>{children}</CreateProject.Provider>
})
interface IHook {
}
function useProviderCreateProject({ }: IHook): CreateProjectType {
    const [data, setData] = useState<CreateProjectModel>(new CreateProjectModel());
    const onSubmit = async () => {
        let uc = new ResponseUseCase();
        uc.status = false
        const res = await TaskAPI.addProject(data);
        if (res.Status) {
            uc.status = true;
            Object.assign(data, new CreateProjectModel());
            return uc;
        }
        uc.message = res.Message
        return uc;
    }

    return {
        data,
        onSubmit
    }
}