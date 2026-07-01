import { makeObservable, observable } from "mobx";
import { observer } from "mobx-react";
import { createContext, useContext, useState } from "react";
import { STEP_APPLICATION } from "src/model/app-model";
export class DataCreateAppContext {
    @observable id: any;
    @observable step: STEP_APPLICATION = STEP_APPLICATION.TYPE_APP_STEP1;
    @observable type?: number = undefined
    @observable environment_type?: number = undefined;
    @observable name?: string = "";
    @observable name_area?: string = undefined
    @observable tags?: number[] = [];
    @observable tags_area?: number[] = [];
    @observable errNameArea?: boolean = false
    // @observable errTagsArea?: boolean = false
    @observable dataArea?: any[] = undefined

    constructor() {
        makeObservable(this);
    }
}

export type CreateAppContextType = {
    data: DataCreateAppContext;
    onStep1: (type: number) => void;
    onStep2: (type: number) => void;
    onAddArea: () => void;
};

export const CreateAppContext = createContext<CreateAppContextType>({
    data: new DataCreateAppContext(),
    onStep1: (type: number) => { },
    onStep2: (type: number) => { },
    onAddArea: () => { }
});

export function useCreateAppContext(): CreateAppContextType {
    return useContext(CreateAppContext);
}

interface Iprop {
    children?: React.ReactNode;
}

export const CreateAppContextProvider = observer(({ children }: Iprop) => {
    const [data, setData] = useState<DataCreateAppContext>(new DataCreateAppContext());
    const ValidateStep1 = () => {
        let isCheck = true



        return isCheck
    }
    const ValidateStep2 = () => {
        let isCheck = true


        return isCheck
    }

    const onStep1 = (type) => {
        if (!ValidateStep1()) return
        data.type = type
        data.step = STEP_APPLICATION.ENVIRONMENT_STEP2
    };

    const onStep2 = (type) => {
        if (!ValidateStep2()) return
        data.environment_type = type
        data.step = STEP_APPLICATION.INPUT_DEVICERS_STEP3
    }

    const ValidateModalArea = () => {

        let isCheck = true
        if (data.name_area == "") {
            isCheck = false
            data.errNameArea = true
        } else {
            data.errNameArea = false
        }

        return isCheck
    }
    const onAddArea = () => {
        if (!ValidateModalArea()) return
    }


    return <CreateAppContext.Provider value={{
        data,
        onStep1,
        onStep2,
        onAddArea
    }}>
        {children}
    </CreateAppContext.Provider>;
});
