import { makeAutoObservable, observable } from 'mobx';
import { observer } from "mobx-react";
import moment from 'moment';
import React, { useContext, useState } from "react";
import { ProductAPI } from '../../../based/servers';
import { ManageGauranteeModel, ResponseUseCase } from '../../../models';

export class DataCreateGauranteeModel {
    @observable id?: string = "";
    @observable name?: string = "";
    @observable duration_in_months: string = ""
    @observable created_at: moment.Moment = moment();
    @observable is_active: number = 1
    @observable error_name?: string = ""
    @observable error_month?: string = ""
    constructor() {
        makeAutoObservable(this)
    }
}

export const CreateGauranteeContext = React.createContext<CreateGauranteeContextType>({
    data: new DataCreateGauranteeModel(),
    onSubmit: () => new Promise<any>(() => { }),
    onUpdate: () => new Promise<any>(() => { }),
    onClear: () => { },
    initDataUpdate: (gauranteeUpdate: ManageGauranteeModel) => { " " },
    onDelete: (id) => new Promise<any>(() => { }),
})

export type CreateGauranteeContextType = {
    data: DataCreateGauranteeModel
    onSubmit: () => Promise<any>
    onUpdate: () => Promise<any>
    onClear: () => void
    initDataUpdate: (gauranteeUpdate: ManageGauranteeModel) => void
    onDelete: (id) => Promise<any>
}

export function useCreateGauranteeContext(): CreateGauranteeContextType {
    return useContext(CreateGauranteeContext)
}

interface IProps {
    children: React.ReactNode
}

export const CreateGauranteeProvider = observer(({ children }: IProps) => {
    const zoomUsValue = useProviderCreateGauranteeContext()
    return <CreateGauranteeContext.Provider value={zoomUsValue}>{children}</CreateGauranteeContext.Provider>
})

function useProviderCreateGauranteeContext(): CreateGauranteeContextType {
    const [data, setData] = useState<DataCreateGauranteeModel>(new DataCreateGauranteeModel())

    const initDataUpdate = async (gauranteeUpdate) => {
        let resDetail = await getDetailGaurantee(gauranteeUpdate.id);
        data.id = resDetail.id;
        data.name = resDetail.name;
        data.is_active = resDetail.is_active;
        data.duration_in_months = resDetail.duration_in_months;
        data.error_name = "";
        data.error_month = "";
    }

    const onClear = () => {
        setData(new DataCreateGauranteeModel())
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
            duration_in_months: data.duration_in_months,
            created_at: data.created_at,
        }

        let resApi = await ProductAPI.createGaurantee(params)
        if (resApi.Status) {
            res.status = true
            res.message = 'success_create_gaurantee'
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
                duration_in_months: data.duration_in_months,
                created_at: data.created_at,
            }
            let resApi = await ProductAPI.updateGaurantee(data!.id, params)
            if (resApi.Status) {
                res.status = true
                res.message = 'success_update_gaurantee'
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
            let resApi = await ProductAPI.deleteGaurantee(item!.id)
            if (resApi.Status) {
                res.status = true
                res.message = "success_delete_gaurantee"
            } else {
                res.status = false
                res.message = resApi.Message
            }
        }
        return res
    }
    const getDetailGaurantee = async (id) => {
        let resDetail = await ProductAPI.getGauranteeDetail(id)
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

