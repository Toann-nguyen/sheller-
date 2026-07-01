import { makeObservable, observable } from "mobx";
import { observer } from "mobx-react";
import React, { useContext, useMemo } from "react";
import { IPOS } from "../../../models";
import { useCoreStores } from "../../../stores";

export class DataCameraAIListPeople {
    @observable viewStore?: IPOS = undefined;
    constructor() {
        makeObservable(this);
    }
}

interface IProps {
    children: React.ReactNode;
}

export const CameraAIListPeopleProvider = observer(({ children }: IProps) => {
    const { sessionStore } = useCoreStores();
    useMemo(async () => {
        // if (isCallCreate.current) return;
        if (!sessionStore.session) {
            return;
        }
        // socketAICameraService.connect("http://192.168.0.101:8001", () => { });

    }, [sessionStore.session])

    return <CameraAIListPeopleContext.Provider value={{}}>
        {children}
    </CameraAIListPeopleContext.Provider>
})


export const CameraAIListPeopleContext = React.createContext<CameraAIListPeopleContextType>({

})

export type CameraAIListPeopleContextType = {

}

export function useCameraAIListPeopleContext(): CameraAIListPeopleContextType {
    return useContext(CameraAIListPeopleContext)
}