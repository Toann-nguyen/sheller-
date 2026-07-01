import { makeObservable, observable } from 'mobx';
import { observer } from "mobx-react";
import React, { useContext, useMemo, useState } from "react";
import { ProductAPI } from '../../../based/servers';
import { ManageTaxModel, ResponseUseCase } from '../../../models';
import { useManageTaxContext } from './manage-tax-context-provider';

export class DataCreateTaxModel {
    @observable id?: string = "";
    @observable name: string = "";
    @observable is_active: number = 1
    @observable is_default: number = 0
    @observable rate: string = ''
    @observable description?: string = undefined;
    @observable error_name?: string = undefined
    @observable error_tax_rate?: string = undefined
    constructor() {
        makeObservable(this)
    }
}

export const CreateTaxContext = React.createContext<CreateTaxContextType>({
    data: new DataCreateTaxModel(),
    onSubmit: () => new Promise<any>(() => { }),
    onUpdate: () => new Promise<any>(() => { }),
    onClear: () => { },
    initDataUpdate: (taxUpdate: ManageTaxModel) => { " " },
    onDelete: (id) => new Promise<any>(() => { }),
})

export type CreateTaxContextType = {
    data: DataCreateTaxModel
    onSubmit: () => Promise<any>
    onUpdate: () => Promise<any>
    onClear: () => void
    initDataUpdate: (taxUpdate: ManageTaxModel) => void
    onDelete: (id) => Promise<any>
}

export function useCreateTaxContext(): CreateTaxContextType {
    return useContext(CreateTaxContext)
}

interface IProps {
    children: React.ReactNode
}

export const CreateTaxProvider = observer(({ children }: IProps) => {
    const zoomUsValue = useProviderCreateTaxContext()
    return <CreateTaxContext.Provider value={zoomUsValue}>{children}</CreateTaxContext.Provider>
})

function useProviderCreateTaxContext(): CreateTaxContextType {
    const [data, setData] = useState<DataCreateTaxModel>(new DataCreateTaxModel())
    const { itemUpdate, isCreate } = useManageTaxContext()


    const initDataUpdate = async (taxUpdate) => {
        let resDetail = await getDetailUnit(taxUpdate.id);
        data.id = resDetail.id;
        data.name = resDetail.name;
        data.is_default = resDetail.is_default
        data.is_active = resDetail.status;
        data.rate = resDetail.rate;
        data.description = resDetail.description;
    }

    const onClear = () => {
        setData(new DataCreateTaxModel())
    }

    const onSubmit = async (): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: undefined
        }

        let params = {
            name: data.name,
            status: data.is_active,
            is_default: data.is_default,
            rate: data.rate,
            description: data.description,
        }

        let resApi = await ProductAPI.createTax(params)
        if (resApi.Status) {
            res.status = true
            res.message = res.message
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

        let params = {
            name: data.name,
            status: data.is_active,
            is_default: data.is_default,
            rate: data.rate,
            description: data.description,
        }
        let resApi = await ProductAPI.updateTax(data!.id, params)
        if (resApi.Status) {
            res.status = true
            res.message = res.message
            onClear()
        } else {
            res.status = false
            res.message = resApi.Message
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
            let resApi = await ProductAPI.deleteTax(item!.id)
            if (resApi.Status) {
                res.status = true
                res.message = res.message
            } else {
                res.status = false
                res.message = resApi.Message
            }
        }
        return res
    }

    const getDetailUnit = async (id) => {
        let resDetail = await ProductAPI.getTaxDetail(id)
        if (resDetail.Status) {
            return resDetail.Data.data;
        }
        return undefined;
    }

    useMemo(() => {
        if (isCreate) {
            if (!itemUpdate) {
                setData(new DataCreateTaxModel())
            } else {
                initDataUpdate(itemUpdate);
            }
        }
    }, [itemUpdate, isCreate])


    return {
        data: data,
        onSubmit: onSubmit,
        onClear: onClear,
        onUpdate: onUpdate,
        initDataUpdate: initDataUpdate,
        onDelete: onDelete
    }
}

