import { makeAutoObservable, observable } from 'mobx';
import { observer } from "mobx-react";
import moment from 'moment';
import React, { useContext, useState } from "react";
import { ProductAPI } from '../../../based/servers';
import { AutomaticOrderModel, Payments, ResponseUseCase, Shipping, Sources } from '../../../models';



export class DataCreateAutomaticOrderModel {
    @observable id?: string = "";
    @observable name: string = "";
    @observable created_at: moment.Moment = moment();
    @observable is_active: number = 1;
    @observable error_name?: string = "";
    @observable warehouse_action: number[] = []
    @observable shipping_action: number[] = []
    @observable payment_action: number[] = []
    @observable is_trigger: number = 1
    @observable time: string = ""
    @observable source: Sources = new Sources();
    @observable payments: Payments = new Payments();
    @observable shipping: Shipping = new Shipping();
    constructor() {
        makeAutoObservable(this)
    }
}

export const CreateAutomaticOrderContext = React.createContext<CreateAutomaticOrderContextType>({
    data: new DataCreateAutomaticOrderModel(),
    onSubmit: () => new Promise<any>(() => { }),
    onUpdate: () => new Promise<any>(() => { }),
    onClear: () => { },
    initDataUpdate: (unitUpdate: AutomaticOrderModel) => { " " },
    onDelete: (id) => new Promise<any>(() => { }),
})

export type CreateAutomaticOrderContextType = {
    data: DataCreateAutomaticOrderModel
    onSubmit: () => Promise<any>
    onUpdate: () => Promise<any>
    onClear: () => void
    initDataUpdate: (unitUpdate: AutomaticOrderModel) => void
    onDelete: (id) => Promise<any>
}

export function useCreateAutomaticOrderContext(): CreateAutomaticOrderContextType {
    return useContext(CreateAutomaticOrderContext)
}

interface IProps {
    children: React.ReactNode
}

export const CreateAutomaticOrderProvider = observer(({ children }: IProps) => {
    const zoomUsValue = useProviderCreateAutomaticOrderContext()
    return <CreateAutomaticOrderContext.Provider value={zoomUsValue}>{children}</CreateAutomaticOrderContext.Provider>
})

function useProviderCreateAutomaticOrderContext(): CreateAutomaticOrderContextType {
    const [data, setData] = useState<DataCreateAutomaticOrderModel>(new DataCreateAutomaticOrderModel())

    const initDataUpdate = async (unitUpdate) => {
        let resDetail = await getDetailAutomaticOrder(unitUpdate.id);
        data.id = resDetail.id;
        data.name = resDetail.name;
        data.is_active = resDetail.is_active;
        data.error_name = "";
    }

    const onClear = () => {
        setData(new DataCreateAutomaticOrderModel())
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
            created_at: data.created_at,
        }

        let resApi = await ProductAPI.createUnit(params)
        if (resApi.Status) {
            res.status = true
            res.message = 'success_create_unit'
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
            }
            let resApi = await ProductAPI.updateCountingUnit(data!.id, params)
            if (resApi.Status) {
                res.status = true
                res.message = 'success_update_unit'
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
                res.message = "success_delete_unit"
            } else {
                res.status = false
                res.message = resApi.Message
            }
        }
        return res
    }
    const getDetailAutomaticOrder = async (id) => {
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

