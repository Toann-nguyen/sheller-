import { observer } from "mobx-react";
import React, { useContext, useEffect, useState } from "react";
import { CreateCategoryModel, ImagesProductModel, ProductAPI } from "../../../based/servers";

export type CreateCategoryContextType = {
    data: CreateCategoryModel;
    setData: (value: CreateCategoryModel) => void;
    clearData: () => void;
    onCreateCategory: () => Promise<any>;
    initDataUpdate: (item: any) => void;
    onUpdateCategory: () => Promise<any>;
}
export const CreateCategoryContext = React.createContext<CreateCategoryContextType>({
    data: new CreateCategoryModel(),
    setData: (value: CreateCategoryModel) => { throw "" },
    clearData: () => { throw "" },
    onCreateCategory: () => new Promise(() => { }),
    initDataUpdate: (item: any) => { throw "" },
    onUpdateCategory: () => new Promise(() => { }),
});
export function useCreateCategoryContext(): CreateCategoryContextType {
    return useContext(CreateCategoryContext)
}

interface IProps {
    children: React.ReactNode;
}

export const CreateCategoryProvider = observer(({ children }: IProps) => {
    const zoomUsValue = useProviderCreateCategoryContext()
    return <CreateCategoryContext.Provider value={zoomUsValue}>{children}</CreateCategoryContext.Provider>
})

function useProviderCreateCategoryContext(): CreateCategoryContextType {
    const [data, setData] = useState<CreateCategoryModel>(new CreateCategoryModel())

    const initData = () => {
        data.is_active = 1;
        data.parent_id = 0;
    }

    useEffect(() => {
        initData()
    }, [])

    const initDataUpdate = async (itemUpdate) => {
        let resDetail = await getDetailCategory(itemUpdate.id);
        if (resDetail) {
            data.id = resDetail.id;
            data.name = resDetail.name;
            data.is_active = resDetail.is_active;
            data.parent_id = resDetail?.parent_id;
            data.code = resDetail?.code;
            data.image_ids = resDetail?.image_ids;
            data.image = new ImagesProductModel();
            data.image.id = resDetail?.image_ids && resDetail?.image_ids[0];
        }
    }

    const clearData = () => {
        setData(new CreateCategoryModel())
    }

    const getDetailCategory = async (id) => {
        let res = await ProductAPI.detailCategory(id);
        if (res.Status) {
            return res.Data.data;
        }
        return undefined;
    }

    const onCreateCategory = async (): Promise<any> => {
        let res = {
            status: false,
            data: undefined,
            message: ''
        }

        let param = {
            name: data.name,
            is_active: data.is_active,
            parent_id: data.parent_id,
            image_ids: [data.image?.id]
        }

        console.log('param', param)

        let resApi = await ProductAPI.createCategories(param);
        if (resApi.Status) {
            res.message = resApi.Message;
            res.status = true;
            res.data = resApi.Data.data;
        }
        res.message = resApi.Message;
        return res;
    }

    const onUpdateCategory = async (): Promise<any> => {
        let res = {
            status: false,
            data: undefined,
            message: ''
        }

        let param = {
            name: data.name,
            is_active: data.is_active,
            parent_id: data.parent_id,
            image_ids: data?.image ? [data.image?.id] : data.image_ids
        }

        console.log('param', param, data)

        let resApi = await ProductAPI.updateCategories(data.id, param);
        if (resApi.Status) {
            res.message = resApi.Message;
            res.status = true;
            res.data = resApi.Data.data;
        }
        res.message = resApi.Message;
        return res;
    }

    return {
        data: data,
        setData: setData,
        clearData: clearData,
        onCreateCategory: onCreateCategory,
        initDataUpdate: initDataUpdate,
        onUpdateCategory: onUpdateCategory,
    }
}