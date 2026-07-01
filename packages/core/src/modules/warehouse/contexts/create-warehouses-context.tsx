import { runInAction } from "mobx";
import { createContext, useContext, useEffect, useState } from "react";
import { CreateWarehousesModel, WarehouseAPI } from "../../../based/servers";
import { ListWarehousesContext, ListWarehousesContextType } from "./ListWarehousesProvider";

interface Iprop {
    children?: React.ReactNode;
}

export type CreateWarehousesContextType = {
    data: CreateWarehousesModel,
    clearData: () => void;
    onSubmit: () => Promise<any>
    onUpdate: () => Promise<any>
}

export const CreateWarehousesContext = createContext<CreateWarehousesContextType>(
    {
        data: new CreateWarehousesModel(),
        clearData: () => { throw "" },
        onSubmit: () => { throw "" },
        onUpdate: () => { throw "" },
    }

)

export function useCreateWarehousesContext(): CreateWarehousesContextType {
    return useContext(CreateWarehousesContext)
}

export const CreateWareHousesContextProvider = ({ children }: Iprop) => {
    const zoomUsValue = useProviderCreateWarehousesContext()

    return <CreateWarehousesContext.Provider value={zoomUsValue}>{children}</CreateWarehousesContext.Provider>
}

const useProviderCreateWarehousesContext = (): CreateWarehousesContextType => {
    const [data, setData] = useState<CreateWarehousesModel>(new CreateWarehousesModel())
    const { itemUpdate } = useContext(ListWarehousesContext) as ListWarehousesContextType;
    useEffect(() => {
        runInAction(() => {
            data.id = itemUpdate?.id;
            data.name = itemUpdate?.name;
            data.image_ids = itemUpdate?.image_ids;
            data.address = itemUpdate?.address;
            data.description = itemUpdate?.description;
            data.province = itemUpdate?.province;
            data.is_active = itemUpdate?.is_active;
            data.is_default = itemUpdate?.is_default === 1 ? true : false;
            data.ward = itemUpdate?.ward;
            data.district = itemUpdate?.district;
            data.phone_number = itemUpdate?.phone_number;
            data.manager = itemUpdate?.managed_by;
        })
    }, [itemUpdate])

    const clearData = () => {
        data.name = undefined;
        data.manager = undefined;
        data.phone_number = undefined;
        data.province = undefined;
        data.district = undefined;
        data.ward = undefined;
        data.address = undefined;
        data.description = undefined;
        data.is_default = undefined;
        data.is_active = 1;
        data.image = undefined;
        data.image_ids = [];
        data.preview = undefined;
    }

    const onSubmit = async (): Promise<any> => {
        let res = {
            status: false,
            data: undefined,
            message: "",
        }

        let param = {
            name: data.name,
            managed_by: {
                id: data.manager?.id,
                fullname: data.manager?.fullname
            },
            phone_number: data.phone_number,
            province: data.province,
            district: data.district,
            ward: data.ward,
            address: data.address,
            is_active: data.is_active,
            is_default: data.is_default == true ? 1 : 0,
            description: data?.description,
            image_ids: [data?.images?.id],
        }

        let resApi = await WarehouseAPI.createWarehouses(param)
        if (resApi.Status) {
            res.status = true;
            res.message = resApi.Message;
            return res;
        }
        res.message = resApi.Message;
        return res;
    }

    const onUpdate = async (): Promise<any> => {
        let res = {
            status: false,
            data: undefined,
            message: "",
        }

        let param = {
            name: data.name,
            managed_by: {
                id: data.manager?.id,
                fullname: data.manager?.fullname
            },
            phone_number: data.phone_number,
            province: data.province,
            district: data.district,
            ward: data.ward,
            address: data.address,
            is_active: data.is_active,
            is_default: data.is_default == true ? 1 : 0,
            description: data?.description,
            image_ids: [data?.images?.id],
        }

        let resApi = await WarehouseAPI.updateWarehouse(itemUpdate?.id, param)
        if (resApi.Status) {
            res.status = true;
            res.message = resApi.Message;
            return res;
        }
        res.message = resApi.Message;
        return res;
    }


    return {
        data: data,
        clearData: clearData,
        onSubmit: onSubmit,
        onUpdate,
    }
}






