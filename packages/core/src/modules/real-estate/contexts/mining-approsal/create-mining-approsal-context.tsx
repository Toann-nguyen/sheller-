import { observer } from "mobx-react";
import React, { useContext, useState } from "react";
import { RealEstateAPI, STEP_CREATE_MINING } from "../../../../based/servers";
import { CreateMiningApprosalModel, MiningApprosalModel, ResponseUseCase } from "../../../../models";

export type CreateMiningApprosalContextType = {
    data: MiningApprosalModel;
    setData: (value: MiningApprosalModel) => void;
    onClear: () => void
    onCreate: () => Promise<ResponseUseCase<any>>;
    onUpdate: () => Promise<ResponseUseCase<any>>;
    onValidate: () => Promise<any>;
    stepCreate: STEP_CREATE_MINING;
    setStepCreate: (value: STEP_CREATE_MINING) => void;

}
export const CreateMiningApprosalContext = React.createContext<CreateMiningApprosalContextType>({
    data: new MiningApprosalModel(),
    setData: (value: MiningApprosalModel) => { throw "" },
    onClear: () => { },
    onCreate: () => new Promise(() => { }),
    onUpdate: () => new Promise(() => { }),
    onValidate: () => new Promise(() => { }),
    stepCreate: STEP_CREATE_MINING.MAKE_BILL,
    setStepCreate: (value: STEP_CREATE_MINING) => { throw "" }

});
export function useCreateMiningApprosalContext(): CreateMiningApprosalContextType {
    return useContext(CreateMiningApprosalContext)
}

interface IProps {
    children: React.ReactNode;
}

export const CreateMiningApprosalProvider = observer(({ children }: IProps) => {
    const zoomUsValue = useProviderCreateMiningApprosalContext()

    return <CreateMiningApprosalContext.Provider value={zoomUsValue}>{children}</CreateMiningApprosalContext.Provider>
})

const useProviderCreateMiningApprosalContext = (): CreateMiningApprosalContextType => {
    // const { filter, itemUpdate, setItemUpdate, setCreateOrUpdate, isCreateOrUpdate } = useManagementCompanyContext()
    const [data, setData] = useState<MiningApprosalModel>(new MiningApprosalModel())
    const [stepCreate, setStepCreate] = useState<STEP_CREATE_MINING>(STEP_CREATE_MINING.MAKE_BILL)

    const onClear = () => {
        setStepCreate(STEP_CREATE_MINING.MAKE_BILL)
        setData(new MiningApprosalModel())
    }

    const onValidate = async () => {
        let isValid = true;
        // data.err_name = undefined

        // if (data.name == undefined || data.name == null || data.name == "") {
        //     isValid = false
        //     data.err_name = "please_enter_project_name"
        // }
        return isValid
    }

    const onCreate = async (): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: undefined
        }

        let resApi = await RealEstateAPI.postMiningApprosal(data)
        if (resApi.Status) {
            res.status = true
            res.message = resApi.Message
        } else {
            res.status = false
            res.message = resApi.Message
        }
        return res
    }
    const onUpdate = async (): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: undefined
        }
        let params: CreateMiningApprosalModel = {

        }

        let idProject = data.id || 8;
        let resApi = await RealEstateAPI.updateMiningApprosal(idProject, params)
        if (resApi.Status) {
            res.status = true
            res.message = resApi.Message
        } else {
            res.status = false
            res.message = resApi.Message
        }
        return res
    }

    return {
        data: data,
        setData: setData,
        onClear: onClear,
        onCreate: onCreate,
        onUpdate: onUpdate,
        onValidate: onValidate,
        stepCreate: stepCreate,
        setStepCreate: setStepCreate,
    }
}