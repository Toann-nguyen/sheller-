import { makeObservable, observable } from "mobx";
import { observer } from "mobx-react";
import React, { createContext, useContext, useState } from "react";
import { AddressType, GROUD_TYPE, STEP_CAMERA } from "src/model/camera-model";
export class DataCreateCameraContext {
    @observable id: any;
    @observable step: STEP_CAMERA = STEP_CAMERA.ADD_CAMERA_STEP1;
    @observable name?: string = undefined;
    @observable groud?: GROUD_TYPE = undefined
    @observable tags?: number[] = [];
    @observable stream_url: any;
    @observable detail_address?: string = undefined;
    @observable address?: AddressType = new AddressType()
    @observable errorName: boolean = false;
    @observable errorGroup: boolean = false;
    @observable errorTags: boolean = false;
    @observable errorDetailAddress: boolean = false;

    constructor() {
        makeObservable(this);
    }
}

export type CreateCameraContextType = {
    data: DataCreateCameraContext;
    onStep1: () => void;
    address?: any;
    setAddress: (value) => void;
    onStep2: () => void;


};

export const CreateCameraContext = createContext<CreateCameraContextType>({
    data: new DataCreateCameraContext(),
    onStep1: () => { },
    onStep2: () => { },
    setAddress: () => { },
    address: undefined,
});

export function useCreateCameraContext(): CreateCameraContextType {
    return useContext(CreateCameraContext);
}

interface Iprop {
    children?: React.ReactNode;
}

export const CreateCameraContextProvider = observer(({ children }: Iprop) => {
    const [data, setData] = useState<DataCreateCameraContext>(new DataCreateCameraContext());
    const [address, setAddress] = React.useState();
    const ValidateStep1 = () => {
        let isCheck = true
        if (!data.name) {
            isCheck = false
            data.errorName = true
        } else {
            data.errorName = false
        }
        if (!data.groud) {
            isCheck = false
            data.errorGroup = true
        } else {
            data.errorGroup = false
        }
        if (data.tags?.length! <= 0) {
            isCheck = false
            data.errorTags = true
        } else {
            data.errorTags = false
        }
        return isCheck
    }
    const ValidateStep2 = () => {
        let isCheck = true
        if (!data.detail_address) {
            isCheck = false
            data.errorDetailAddress = true
        } else {
            data.errorDetailAddress = false
        }

        return isCheck
    }

    const onStep1 = () => {
        if (!ValidateStep1()) return
        data.step = STEP_CAMERA.SELECT_ADDRESS_STEP2
    };

    const onStep2 = () => {
        if (!ValidateStep2()) return
        data.step = STEP_CAMERA.SET_COORDINATES_STEP3
    }

    return <CreateCameraContext.Provider value={{
        data,
        onStep1,
        onStep2,
        address,
        setAddress
    }}>
        {children}
    </CreateCameraContext.Provider>;
});
