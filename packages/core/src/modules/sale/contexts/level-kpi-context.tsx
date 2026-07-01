import { observer } from "mobx-react";
import React, { useContext, useMemo, useState } from "react";
import { KPI_API } from "../../../based/servers/api/kpi.api";
import { LevelKPIDetailModel, LevelKPIModel, ResponseUseCase } from "../../../models";

export type LevelKPIContextType = {
    data: LevelKPIModel;
    setData: (value: LevelKPIModel) => void;
    onClear: () => void
    onCreate: () => Promise<ResponseUseCase<any>>;
    addRevenueTarget: (value: number) => Promise<ResponseUseCase<any>>;
    updateRevenueTarget: (id: number, value: number) => Promise<ResponseUseCase<any>>;
    deleteRevenueTarget: (id: number) => Promise<ResponseUseCase<any>>;
    addLevel: () => Promise<ResponseUseCase<any>>;
    updateLevel: (item: LevelKPIDetailModel) => Promise<ResponseUseCase<any>>;
    deleteLevel: (id: number) => Promise<ResponseUseCase<any>>;
}
export const LevelKPIContext = React.createContext<LevelKPIContextType>({
    data: new LevelKPIModel(),
    setData: (value: LevelKPIModel) => { throw "" },
    onClear: () => { },
    onCreate: () => new Promise(() => { }),
    addRevenueTarget: () => new Promise(() => { }),
    updateRevenueTarget: () => new Promise(() => { }),
    deleteRevenueTarget: () => new Promise(() => { }),
    addLevel: () => new Promise(() => { }),
    updateLevel: () => new Promise(() => { }),
    deleteLevel: () => new Promise(() => { }),
});
export function useLevelKPIContext(): LevelKPIContextType {
    return useContext(LevelKPIContext)
}

interface IProps {
    children: React.ReactNode;
}

export const LevelKPIProvider = observer(({ children }: IProps) => {
    const zoomUsValue = useProviderLevelKPIContext()
    return <LevelKPIContext.Provider value={zoomUsValue}>{children}</LevelKPIContext.Provider>
})

const useProviderLevelKPIContext = (): LevelKPIContextType => {
    const [data, setData] = useState<LevelKPIModel>(new LevelKPIModel())
    const getLevels = async () => {
        data.listLevels = [];
        let res = await KPI_API.getLevelRevenueKPIs();
        if (res.Status) {
            if (res.Data.data.length > 0)
                data.listLevels = res.Data.data.sort((a, b) => a.id - b.id);
            else {
                addLevel();
            }
        }
    }

    const getRevenueTarget = async () => {
        let res = await KPI_API.getRevenueTargetLevel();
        if (res.Status) {
            data.targetRevenues = res.Data.data.sort((a, b) => a.id - b.id);
        }
    }

    const addRevenueTarget = async (value: number) => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: undefined
        }
        let resAPI = await KPI_API.addRevenueTargetLevel({ target_mark: value });
        if (resAPI.Status) {
            res.status = true;
            res.message = resAPI.Message;
            getRevenueTarget();
        } else {
            res.status = false;
            res.message = resAPI.Message;
        }
        return res;
    }

    const updateRevenueTarget = async (id: number, value: number) => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: undefined
        }
        let resAPI = await KPI_API.updateRevenueTargetLevel(id, { target_mark: value });
        if (resAPI.Status) {
            res.status = true;
            res.message = resAPI.Message;
            getRevenueTarget();
        } else {
            res.status = false;
            res.message = resAPI.Message;
        }
        return res;
    }

    const deleteRevenueTarget = async (id: number) => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: undefined
        }
        let resAPI = await KPI_API.deleteRevenueTargetLevel(id);
        if (resAPI.Status) {
            res.status = true;
            res.message = resAPI.Message;
            getRevenueTarget();
        } else {
            res.status = false;
            res.message = resAPI.Message;
        }
        return res;
    }

    const addLevel = async () => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: undefined
        }
        let param = {
            level_name: `Level ${data.listLevels.length + 1}`
        }
        let resAPI = await KPI_API.addLevelKPI(param);
        if (resAPI.Status) {
            res.status = true;
            res.message = resAPI.Message;
            getLevels();
        } else {
            res.status = false;
            res.message = resAPI.Message;
        }
        return res;
    }

    const updateLevel = async (item: LevelKPIDetailModel) => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: undefined
        }
        let resAPI = await KPI_API.updateLevelKPI(item.id, item);
        if (resAPI.Status) {
            res.status = true;
            res.message = resAPI.Message;
            item.commission = resAPI.Data.data.commission;
        } else {
            res.status = false;
            res.message = resAPI.Message;
        }
        return res;
    }

    const deleteLevel = async (id: number) => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: undefined
        }
        let resAPI = await KPI_API.deleteLevelKPI(id);
        if (resAPI.Status) {
            res.status = true;
            res.message = resAPI.Message;
            getLevels();
        } else {
            res.status = false;
            res.message = resAPI.Message;
        }
        return res;
    }

    useMemo(() => {
        getLevels();
        getRevenueTarget();
    }, [])

    const onClear = () => {
        Object.assign(data, new LevelKPIModel())
    }

    const onCreate = async (): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: undefined
        }
        let param = {

        }
        let resApi = await KPI_API.addKPI(param)
        if (resApi.Status) {
            res.status = true
            res.message = resApi.Message
            onClear()
        } else {
            res.status = false
            res.message = resApi.Message
        }
        return res
    }

    return {
        data,
        setData,
        onClear,
        onCreate,
        addRevenueTarget,
        updateRevenueTarget,
        deleteRevenueTarget,
        addLevel,
        updateLevel,
        deleteLevel,
    }
}