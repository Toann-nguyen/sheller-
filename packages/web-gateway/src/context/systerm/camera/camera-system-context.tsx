import { makeObservable, observable } from "mobx";
import { observer } from "mobx-react";
import { createContext, useContext, useState } from "react";
export class DataCameraSystemContext {
    @observable id: any;
    constructor() {
        makeObservable(this);
    }
}

export type CameraSystemContextType = {
    data: DataCameraSystemContext;
};

export const CameraSystemContext = createContext<CameraSystemContextType>({
    data: new DataCameraSystemContext(),
});

export function useCameraSystemContext(): CameraSystemContextType {
    return useContext(CameraSystemContext);
}

interface Iprop {
    children?: React.ReactNode;
}

export const CameraSystemContextProvider = observer(({ children }: Iprop) => {
    const [data, setData] = useState<DataCameraSystemContext>(new DataCameraSystemContext());


    return <CameraSystemContext.Provider value={{
        data,
    }}>
        {children}
    </CameraSystemContext.Provider>;
});
