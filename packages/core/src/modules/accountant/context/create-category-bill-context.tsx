import { observer } from "mobx-react";
import React, { useContext, useEffect, useState } from "react";
import { AccountingAPI, CreateAccountingCategoryModel } from "../../../based/servers";

export type CreateCategoryBillContextType = {
    data: CreateAccountingCategoryModel;
    setData: (value: CreateAccountingCategoryModel) => void;
    clearData: () => void;
    onCreateCategory: () => Promise<any>;
    initDataUpdate: (item: any) => void;
    onUpdateCategory: () => Promise<any>;
}
export const CreateCategoryBillContext = React.createContext<CreateCategoryBillContextType>({
    data: new CreateAccountingCategoryModel(),
    setData: (value: CreateAccountingCategoryModel) => { throw "" },
    clearData: () => { throw "" },
    onCreateCategory: () => new Promise(() => { }),
    initDataUpdate: (item: any) => { throw "" },
    onUpdateCategory: () => new Promise(() => { }),
});
export function useCreateCategoryBillContext(): CreateCategoryBillContextType {
    return useContext(CreateCategoryBillContext)
}

interface IProps {
    children: React.ReactNode;
}

export const CreateCategoryBillProvider = observer(({ children }: IProps) => {
    const zoomUsValue = useProviderCreateCategoryContext()
    return <CreateCategoryBillContext.Provider value={zoomUsValue}>{children}</CreateCategoryBillContext.Provider>
})

function useProviderCreateCategoryContext(): CreateCategoryBillContextType {
    const [data, setData] = useState<CreateAccountingCategoryModel>(new CreateAccountingCategoryModel())

    const initData = () => {
        data.status = 1;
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
            data.status = resDetail.status;
            data.parent_id = resDetail?.parent_id;
        }
    }

    const clearData = () => {
        setData(new CreateAccountingCategoryModel())
    }

    const getDetailCategory = async (id) => {
        let res = await AccountingAPI.detailCategory(id);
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
            status: data.status,
            parent_id: data.parent_id,
            type: data.type
        }

        let resApi = await AccountingAPI.createCategories(param);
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
            status: data.status,
            parent_id: data.parent_id,
            type: data.type
        }

        let resApi = await AccountingAPI.updateCategories(data.id, param);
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