import { makeAutoObservable, observable } from 'mobx';
import { observer } from 'mobx-react';
import React, { useContext, useEffect, useState } from 'react';
import "reflect-metadata";
import { WarehouseAPI } from '../../../based/servers';
import { IStaffModel } from '../../../models';
import { ResponseUseCase } from '../../../models/response-usecase-model';
import { ListTemplateRFIDContextType } from './list-template-rfid-provider';

export type CreateTemplateRFIDContextType = {
    data: DataCreateTemplateRFIDType
    onSubmit: () => Promise<any>
    onUpdate: () => Promise<any>
    onClear: () => void
    initDataUpdate: (employeeUpdate: IStaffModel) => void
}

export class DataCreateTemplateRFIDType {
    @observable id?: string = undefined;
    @observable name?: string = undefined;
    @observable width?: string = undefined;
    @observable height?: string = undefined;
    @observable long?: string = undefined;
    @observable material?: number = undefined;
    @observable tag_type?: number = undefined;
    @observable tag?: number = undefined;
    @observable description?: string = undefined;
    @observable image_id?: string = undefined;
    constructor() {
        makeAutoObservable(this)
    }
}


export const CreateTemplateRFIDContext = React.createContext<CreateTemplateRFIDContextType>({
    data: new DataCreateTemplateRFIDType(),
    onSubmit: () => new Promise<any>(() => { }),
    onUpdate: () => new Promise<any>(() => { }),
    onClear: () => { },
    initDataUpdate: (employeeUpdate: IStaffModel) => { " " }
})

export function useCreateTemplateRFIDContext(): CreateTemplateRFIDContextType {
    return useContext(CreateTemplateRFIDContext)
}

interface IProps {
    children: React.ReactNode;
    context: any;
}

export const CreateTemplateRFIDProvider = observer(({ children, context }: IProps) => {
    const zoomUsValue = useProviderCreateTemplateRFIDContext(context)
    return <CreateTemplateRFIDContext.Provider value={zoomUsValue}>{children}</CreateTemplateRFIDContext.Provider>
})


function useProviderCreateTemplateRFIDContext(context): CreateTemplateRFIDContextType {
    const [data, setData] = useState<DataCreateTemplateRFIDType>(new DataCreateTemplateRFIDType())
    const { setCreate, setItemUpdate, itemUpdate, isCreate } = useContext(context) as ListTemplateRFIDContextType;
    const initDataUpdate = async (itemUpdate) => {
        Object.assign(data, itemUpdate);
    }

    useEffect(() => {
        if (itemUpdate && isCreate) {
            initDataUpdate(itemUpdate)
        }
    }, [isCreate, itemUpdate])

    const onClear = () => {
        Object.assign(data, new DataCreateTemplateRFIDType());
        setItemUpdate(undefined);
        setCreate(false);

    }

    const onSubmit = async (): Promise<ResponseUseCase<any>> => {

        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: undefined
        }

        let resCreate = await WarehouseAPI.createTemplateRFID(data);
        if (resCreate.Status) {
            res.status = true
            res.message = 'create_success'
            onClear()
        } else {
            res.status = false
            res.message = resCreate.Message
        }
        return res
    }

    const onUpdate = async (): Promise<any> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: undefined
        }
        let resCreate = await WarehouseAPI.updateTemplateRFID(data);
        if (resCreate.Status) {
            res.status = true
            res.message = 'update_success'
            onClear()
        } else {
            res.status = false
            res.message = resCreate.Message
        }
        return res
    }

    return {
        data: data,
        onSubmit: onSubmit,
        onUpdate: onUpdate,
        onClear: onClear,
        initDataUpdate: initDataUpdate
    }
}
