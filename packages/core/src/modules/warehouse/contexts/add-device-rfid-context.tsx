import { observer } from "mobx-react";
import { createContext, useContext, useEffect, useState } from "react";
import { WarehouseAPI } from "../../../based/servers";
import { ResponseUseCase } from "../../../models";
import { DeviceRFIDModel, IProducerDeviceRFID } from "../../../models/device-rfid-model";
import { ManagerDeviceRFIDContext, ManagerDeviceRFIDContextType } from "./manager-device-rfid-context";

interface Iprop {
    children?: React.ReactNode;
}

export type CreateDeviceRFIDContextType = {
    data: DeviceRFIDModel;
    clearData: () => void
    onCreate: () => Promise<ResponseUseCase<any>>;
    onUpdate: () => Promise<any>;
    producer: IProducerDeviceRFID[];
}

export const CreateDeviceRFIDContext = createContext<any>(
    {
        data: new DeviceRFIDModel(),
        clearData: () => { throw "" },
        onCreate: () => new Promise(() => { }),
        onUpdate: () => new Promise(() => { }),
        producer: []
    }

)

export function useCreateDeviceRFIDContext(): CreateDeviceRFIDContextType {
    return useContext(CreateDeviceRFIDContext)
}

export const CreateDeviceRFIDContextProvider = observer(({ children }: Iprop) => {
    const zoomUsValue = useProviderCreateDeviceRFIDContext()

    return <CreateDeviceRFIDContext.Provider value={zoomUsValue}>{children}</CreateDeviceRFIDContext.Provider>
})

export const useProviderCreateDeviceRFIDContext = (): CreateDeviceRFIDContextType => {
    const [data, setData] = useState<DeviceRFIDModel>(new DeviceRFIDModel())
    const { itemUpdate } = useContext(ManagerDeviceRFIDContext) as ManagerDeviceRFIDContextType;
    const [producer, setProducer] = useState<IProducerDeviceRFID[]>([])

    useEffect(() => {
        WarehouseAPI.getCodeDeviceRFID().then((res) => {
            if (res.Status) {
                let temp = res.Data.data;
                data.code = temp?.code;
                data.customer_code = temp?.customer_code;
            }
        })
    }, [])

    useEffect(() => {
        WarehouseAPI.getProducerDeviceRFID().then((res) => {
            if (res.Status) {
                setProducer(res.Data.data)
            }
        })
    }, [])


    useEffect(() => {
        if (itemUpdate) {
            Object.assign(data, itemUpdate);
            data.type_device = Number(itemUpdate.type_device);
        }
    }, [itemUpdate])

    const onCreate = async (): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }
        let resData = await WarehouseAPI.createDeviceRFID({
            ...data,
            ip_lan: data.ip_lan,
        });
        if (resData.Status) {
            res.status = true;
            res.data = resData.Data.data;
        } else {
            res.message = resData.Message;
        }
        return res;
    }

    const onUpdate = async (): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }
        let resData = await WarehouseAPI.updateDeviceRFID(data.id, {
            ...data,
        });
        if (resData.Status) {
            res.status = true;
            res.data = resData.Data.data;
        } else {
            res.message = resData.Message;
        }
        return res;
    }


    const clearData = () => {
        let object = new DeviceRFIDModel()
        Object.assign(data, object);
    }

    return {
        data: data,
        onCreate,
        onUpdate,
        clearData: clearData,
        producer,
    }
}