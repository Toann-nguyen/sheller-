import { observer } from "mobx-react";
import React, { useContext, useState } from "react";
import { CreateProductModel, ProductAPI } from '../../../based/servers';
import { ResponseUseCase } from '../../../models';

export const CreateDataComboProductContext = React.createContext<CreateDataComboProductContextType>({
    data: new CreateProductModel(),
    onSubmit: () => new Promise<any>(() => { }),
})

export type CreateDataComboProductContextType = {
    data: CreateProductModel
    onSubmit: () => Promise<ResponseUseCase<any>>
}

export function useCreateComboProductContext(): CreateDataComboProductContextType {
    return useContext(CreateDataComboProductContext)
}

interface IProps {
    children: React.ReactNode
    type: "group" | "bundle"
}

export const CreateComboProductProvider = observer(({ children, type }: IProps) => {
    const zoomUsValue = useProviderContext(type)
    return <CreateDataComboProductContext.Provider value={zoomUsValue}>{children}</CreateDataComboProductContext.Provider>
})

function useProviderContext(type): CreateDataComboProductContextType {
    const [data, setData] = useState<CreateProductModel>(new CreateProductModel())

    const onClear = () => {
        setData(new CreateProductModel())
    }
    const onSubmit = async (): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: undefined
        }

        let counting_unit_exchanges = data.units?.map((unit1, ind1: number) => {
            let unit_item = data.units?.map((unit2, ind2: number) => {
                if (ind2 > ind1 && ind1 > 0) {
                    let qty = (unit2?.qty && unit1?.qty && unit1?.qty > 0) ? unit2?.qty / unit1?.qty : null;
                    return {
                        from: ind1 + 1,
                        to: ind2 + 1,
                        value: qty,
                    }
                } else {
                    return {};
                }
            })
            return unit_item?.filter(x => Object.keys(x).length !== 0);
        });

        let params = {
            "name": data.name,
            "sku": data.sku,
            "barcode": data.barcode,
            "type": type,
            "categories": data.category,
            "is_service": data.is_service,
            "image_ids": data.image_ids,
            "video_ids": [],
            "ingredient_products": data.ingredient_products,
            counting_units: data.units?.map(unit => {
                return {
                    id: unit.counting_unit?.id,
                    name: unit.counting_unit?.name,
                    long: unit?.long,
                    width: unit?.width,
                    height: unit?.height,
                    weight: unit?.weight,
                    box_type_id: unit?.box_type_id,
                    is_default: unit?.is_default,
                    ratio: unit.qty,
                }
            }),
            counting_unit_exchanges: counting_unit_exchanges?.flat(),
        }

        let resApi = await ProductAPI.createProduct(params)
        if (resApi.Status) {
            res.status = true
            res.message = 'create_success_combo'
            onClear()
        } else {
            res.status = false
            res.message = resApi.Message
        }
        return res
    }



    return {
        data: data,
        onSubmit: onSubmit,
    }
}

