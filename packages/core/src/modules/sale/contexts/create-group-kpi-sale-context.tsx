import { runInAction } from "mobx";
import { observer } from "mobx-react";
import React, { useContext, useEffect, useState } from "react";
import { KPI_API } from "../../../based/servers";
import { GroupKPISaleModel, OptionKPIModel, ResponseUseCase } from "../../../models";
import { GroupKPISalesContextType } from "./group-kpi-sale-context";

export type CreateGroupKPISaleContextType = {
    listKPI: OptionKPIModel[];
    data: GroupKPISaleModel;
    setData: (value: GroupKPISaleModel) => void;
    onClear: () => void
    onCreate: () => Promise<ResponseUseCase<any>>;
}
export const CreateGroupKPISaleContext = React.createContext<CreateGroupKPISaleContextType>({
    listKPI: [],
    data: new GroupKPISaleModel(),
    setData: (value: GroupKPISaleModel) => { throw "" },
    onClear: () => { },
    onCreate: () => new Promise(() => { }),
});
export function useCreateGroupKPISaleContext(): CreateGroupKPISaleContextType {
    return useContext(CreateGroupKPISaleContext)
}

interface IProps {
    children: React.ReactNode;
    context?: any;
}

export const CreateGroupKPISaleProvider = observer(({ children, context }: IProps) => {
    const zoomUsValue = useProviderCreateGroupKPISaleContext(context)
    return <CreateGroupKPISaleContext.Provider value={zoomUsValue}>{children}</CreateGroupKPISaleContext.Provider>
})

const useProviderCreateGroupKPISaleContext = (context): CreateGroupKPISaleContextType => {
    const { isCreate, itemUpdate, setItemUpdate, onRefresh } = useContext(context) as GroupKPISalesContextType;
    const [data, setData] = useState<GroupKPISaleModel>(new GroupKPISaleModel())
    const [listKPI, setListKPI] = useState<OptionKPIModel[]>([]);

    useEffect(() => {
        KPI_API.getKPIs({ type: 2, status: 1 }).then(res => {
            if (res.Status) {
                setListKPI(res.Data.data)
            }
        })
    }, [])

    useEffect(() => {
        if (isCreate && itemUpdate) {
            runInAction(() => {
                data.id = itemUpdate.id;
                data.name = itemUpdate.name;
                data.kpi_sale_id = itemUpdate.kpi_sale_id;
                data.description = itemUpdate.description;
            });
        }
    }, [isCreate, itemUpdate])


    const onClear = () => {
        Object.assign(data, new GroupKPISaleModel())
        data.name = ''
        data.kpi_sale_id = undefined
        data.description = ''
        setItemUpdate(undefined)
    }

    const onCreate = async (): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: undefined
        }
        const resApi = !itemUpdate?.id ? await KPI_API.addGroupKPI(data) : await KPI_API.updateGroupKPI(itemUpdate?.id, {
            name: data.name,
            description: data.description
        })
        if (resApi.Status) {
            res.status = true
            res.message = resApi.Message;
            onRefresh()
            onClear()
        } else {
            res.status = false
            res.message = resApi.Message
        }
        return res
    }

    return {
        listKPI,
        data: data,
        setData: setData,
        onClear: onClear,
        onCreate: onCreate,
    }
}