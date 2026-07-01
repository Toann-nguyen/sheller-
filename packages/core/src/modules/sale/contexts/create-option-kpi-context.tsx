import { runInAction } from "mobx";
import { observer } from "mobx-react";
import moment from "moment";
import React, { useContext, useEffect, useState } from "react";
import { KPI_API } from "../../../based/servers/api/kpi.api";
import { CreateOptionKPIModel, FrequencyOptionKPIType, FrequencyType, ResponseUseCase } from "../../../models";
import { ListOptionKPIsContextType } from "./list-option-kpi-context";

export type CreateOptionKPIContextType = {
    data: CreateOptionKPIModel;
    setData: (value: CreateOptionKPIModel) => void;
    onClear: () => void
    onCreate: () => Promise<ResponseUseCase<any>>;
    criterias: any[]
}
export const CreateOptionKPIContext = React.createContext<CreateOptionKPIContextType>({
    data: new CreateOptionKPIModel(),
    setData: (value: CreateOptionKPIModel) => { throw "" },
    onClear: () => { },
    onCreate: () => new Promise(() => { }),
    criterias: []
});
export function useCreateOptionKPIContext(): CreateOptionKPIContextType {
    return useContext(CreateOptionKPIContext)
}

interface IProps {
    children: React.ReactNode;
    context?: any;
}

export const CreateOptionKPIProvider = observer(({ children, context }: IProps) => {
    const zoomUsValue = useProviderCreateOptionKPIContext(context)
    return <CreateOptionKPIContext.Provider value={zoomUsValue}>{children}</CreateOptionKPIContext.Provider>
})

const useProviderCreateOptionKPIContext = (context): CreateOptionKPIContextType => {
    const [data, setData] = useState<CreateOptionKPIModel>(new CreateOptionKPIModel())
    const { itemUpdate, isCreate, setItemUpdate } = useContext(context) as ListOptionKPIsContextType;
    const [criterias, setCriterias] = useState<any[]>([]);

    useEffect(() => {
        KPI_API.getCriterias().then(res => {
            if (res.Status) {
                setCriterias(res.Data.data.sort((a, b) => a.id - b.id))
            }
        })
    }, [])

    useEffect(() => {
        if (isCreate) {
            if (itemUpdate)
                runInAction(() => {
                    data.id = itemUpdate.id;
                    data.name = itemUpdate.name;
                    data.description = itemUpdate.descriptions;
                    data.status = itemUpdate.status;
                    data.type = itemUpdate.type;
                    data.frequency = itemUpdate.frequency;
                    if (itemUpdate.frequency === FrequencyType.WEEKLY) {
                        data.frequencyStart = itemUpdate.start_day as any;
                        data.frequencyEnd = itemUpdate.end_day as any;
                    }
                    if (itemUpdate.frequency !== FrequencyType.WEEKLY) {
                        data.frequencyStartType = itemUpdate.start_type === 1 ? FrequencyOptionKPIType.FIRST : FrequencyOptionKPIType.MORE;
                        data.frequencyEndType = itemUpdate.end_type === 1 ? FrequencyOptionKPIType.LAST : FrequencyOptionKPIType.MORE;
                        data.start_date = itemUpdate.start_type != 1 ? moment(itemUpdate.start_date) : undefined;
                        data.end_date = itemUpdate.end_type != 1 ? moment(itemUpdate.end_date) : undefined;
                    }
                    if (itemUpdate.criterias)
                        data.criterias = itemUpdate.criterias.map(x => {
                            x.proportion = x.proportion;
                            x.target_mark = x.target_mark;
                            x.criteria_levels = x.criteria_levels.map(y => {
                                y.level_id = y.level_id;
                                y.target_mark = y.target_mark;
                                return y;
                            })
                            return x;
                        })
                })
            else {
                if (criterias.length > 0) {
                    let criteria = criterias.find(x => x.id === 1);
                    data.criterias = [criteria]
                }
            }
        }
    }, [isCreate, itemUpdate])


    const onClear = () => {
        Object.assign(data, new CreateOptionKPIModel())
        setItemUpdate(undefined)
        if (criterias.length > 0) {
            let criteria = criterias.find(x => x.id === 1);
            criteria.proportion = 0;
            criteria.target_mark = 0;
            data.criterias = [criteria]
        }
    }

    const onCreate = async (): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: undefined
        }
        let param = {
            id: itemUpdate?.id,
            name: data.name,
            status: data.status, // 1: đang sử dụng, 0: tạm dừng
            type: data.type, // 1: cá nhân, 2: nhóm
            frequency: data.frequency, //1: hàng tuần, 2: hàng tháng, 3: hàng quý, 4: hàng năm
            descriptions: data.description,
            start_date: data.frequencyStartType === FrequencyOptionKPIType.MORE ? data.start_date?.format('YYYY-MM-DD') : undefined,
            end_date: data.frequencyEndType === FrequencyOptionKPIType.MORE ? data.end_date?.format('YYYY-MM-DD') : undefined,
            start_day: data.frequency === FrequencyType.WEEKLY ? data.frequencyStart : undefined,
            end_day: data.frequency === FrequencyType.WEEKLY ? data.frequencyEnd : undefined,
            start_type: data.frequencyStartType !== FrequencyOptionKPIType.MORE ? 1 : 2, // 1: ngày đầu tiên, 2: ngày cụ thể -> truyền ở start_date
            end_type: data.frequencyEndType !== FrequencyOptionKPIType.MORE ? 1 : 2, // 1: ngày cuối cùng, 2: ngày cụ thể -> truyền ở start_date
            criterias: data.criterias?.map(x => {
                let model = {
                    id: x.id,
                    criteria_name: x.criteria_name,
                    proportion: x.proportion,
                    target_mark: x.target_mark, // loại nhóm
                    criteria_levels: x.criteria_levels.map(y => {
                        return {
                            level_id: y.level_id,
                            target_mark: y.target_mark
                        }
                    })
                }
                return model;
            })
        }
        let resApi = itemUpdate?.id ? await KPI_API.updateKPI(itemUpdate.id, param) : await KPI_API.addKPI(param)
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
        criterias,
    }
}