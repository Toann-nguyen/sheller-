import { makeAutoObservable, observable } from 'mobx';
import { observer } from "mobx-react";
import moment from 'moment';
import React, { useContext, useState } from "react";
import { ProductAPI } from '../../../based/servers';
import { ManageUnitModel, ResponseUseCase } from '../../../models';

export class DataCreateUnitModel {
    @observable id?: string = "";
    @observable name: string = "";
    @observable created_at: moment.Moment = moment();
    @observable is_active: number = 1;
    @observable description?: string = undefined;
    @observable error_name?: string = "";
    constructor() {
        makeAutoObservable(this)
    }
}

export const CreateUnitContext = React.createContext<CreateUnitContextType>({
    data: new DataCreateUnitModel(),
    onSubmit: () => new Promise<any>(() => { }),
    onUpdate: () => new Promise<any>(() => { }),
    onClear: () => { },
    initDataUpdate: (unitUpdate: ManageUnitModel) => { " " },
    onDelete: (id) => new Promise<any>(() => { }),
})

export type CreateUnitContextType = {
    data: DataCreateUnitModel
    onSubmit: () => Promise<any>
    onUpdate: () => Promise<any>
    onClear: () => void
    initDataUpdate: (unitUpdate: ManageUnitModel) => void
    onDelete: (id) => Promise<any>
}

export function useCreateUnitContext(): CreateUnitContextType {
    return useContext(CreateUnitContext)
}

interface IProps {
    children: React.ReactNode
}

export const CreateUnitProvider = observer(({ children }: IProps) => {
    const zoomUsValue = useProviderCreateStaffContext()
    return <CreateUnitContext.Provider value={zoomUsValue}>{children}</CreateUnitContext.Provider>
})

function useProviderCreateStaffContext(): CreateUnitContextType {
    const [data, setData] = useState<DataCreateUnitModel>(new DataCreateUnitModel())

    const initDataUpdate = async (unitUpdate) => {
        let resDetail = await getDetailUnit(unitUpdate.id);
        data.id = resDetail.id;
        data.name = resDetail.name;
        data.is_active = resDetail.is_active;
        data.description = resDetail.description;
        data.error_name = "";
    }

    const onClear = () => {
        setData(new DataCreateUnitModel())
    }
    const onSubmit = async (): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: undefined
        }
        let params = {
            name: data.name,
            is_active: data.is_active,
            description: data.description,
            created_at: data.created_at,
        }

        let resApi = await ProductAPI.createUnit(params)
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
    const onUpdate = async () => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: undefined
        }
        if (data?.id) {
            let params = {
                name: data.name,
                is_active: data.is_active,
                description: data.description,
            }
            let resApi = await ProductAPI.updateCountingUnit(data!.id, params)
            if (resApi.Status) {
                res.status = true
                res.message = resApi.Message
                onClear()
            } else {
                res.status = false
                res.message = resApi.Message
            }
        }
        return res
    }
    const onDelete = async (item) => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: undefined
        }
        if (item.id) {
            let resApi = await ProductAPI.deleteCountingUnit(item!.id)
            if (resApi.Status) {
                res.status = true
                res.message = resApi.Message
            } else {
                res.status = false
                res.message = resApi.Message
            }
        }
        return res
    }
    const getDetailUnit = async (id) => {
        let resDetail = await ProductAPI.getCountingUnitDetail(id)
        if (resDetail.Status) {
            return resDetail.Data.data;
        }
        return undefined;
    }


    return {
        data: data,
        onSubmit: onSubmit,
        onClear: onClear,
        onUpdate: onUpdate,
        initDataUpdate: initDataUpdate,
        onDelete: onDelete
    }
}

