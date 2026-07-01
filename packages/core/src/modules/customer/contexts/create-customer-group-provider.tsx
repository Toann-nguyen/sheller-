import { makeAutoObservable, observable } from 'mobx';
import { observer } from "mobx-react";
import React, { useContext, useState } from "react";
import { CustomerAPI } from '../../../based/servers';
import { ManageCustomerGroupModel, ResponseUseCase } from '../../../models';

export class DataCreateCustomerGroupModel {
    @observable id?: string = "";
    @observable name: string = "";
    @observable is_active: number = 1;
    @observable description?: string = undefined;
    @observable error_name?: string = "";
    constructor() {
        makeAutoObservable(this)
    }
}

export const CreateCustomerGroupContext = React.createContext<CreateCustomerGroupContextType>({
    data: new DataCreateCustomerGroupModel(),
    onSubmit: () => new Promise<any>(() => { }),
    onUpdate: () => new Promise<any>(() => { }),
    onClear: () => { },
    initDataUpdate: (dataUpdate: ManageCustomerGroupModel) => { " " },
    onDelete: (id) => new Promise<any>(() => { }),
})

export type CreateCustomerGroupContextType = {
    data: DataCreateCustomerGroupModel
    onSubmit: () => Promise<any>
    onUpdate: () => Promise<any>
    onClear: () => void
    initDataUpdate: (dataUpdate: ManageCustomerGroupModel) => void
    onDelete: (id) => Promise<any>
}

export function useCreateCustomerGroupContext(): CreateCustomerGroupContextType {
    return useContext(CreateCustomerGroupContext)
}

interface IProps {
    children: React.ReactNode
}

export const CreateCustomerGroupProvider = observer(({ children }: IProps) => {
    const zoomUsValue = useProviderCreateCustomerGroupContext()
    return <CreateCustomerGroupContext.Provider value={zoomUsValue}>{children}</CreateCustomerGroupContext.Provider>
})

function useProviderCreateCustomerGroupContext(): CreateCustomerGroupContextType {
    const [data, setData] = useState<DataCreateCustomerGroupModel>(new DataCreateCustomerGroupModel())

    const initDataUpdate = async (dataUpdate) => {
        let resDetail = await getDetailCustomerGroup(dataUpdate.id);
        data.id = resDetail.id;
        data.name = resDetail.name;
        data.is_active = resDetail.is_active;
        data.description = resDetail.description;
        data.error_name = "";
    }

    const onClear = () => {
        setData(new DataCreateCustomerGroupModel())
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
        }

        let resApi = await CustomerAPI.createCustomerGroup(params)
        if (resApi.Status) {
            res.status = true
            res.message = 'success_create_customer_group'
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
            let resApi = await CustomerAPI.updateCustomerGroup(data!.id, params)
            if (resApi.Status) {
                res.status = true
                res.message = 'success_update_customer_group'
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
            let resApi = await CustomerAPI.deleteCustomerGroup(item!.id)
            if (resApi.Status) {
                res.status = true
                res.message = "success_delete_customer_group"
            } else {
                res.status = false
                res.message = resApi.Message
            }
        }
        return res
    }
    const getDetailCustomerGroup = async (id) => {
        let resDetail = await CustomerAPI.getCustomerGroupDetail(id)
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

