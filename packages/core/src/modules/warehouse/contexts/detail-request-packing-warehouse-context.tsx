import { observer } from "mobx-react";
import { createContext, useContext, useEffect, useState } from "react";
import { WarehouseAPI } from "../../../based/servers";
import { CreatePackingRequirementWarehouseModel, ProductPackingReqExtends } from "../../../based/servers/params/packing-requirements-warehouse.param";
import { IngredientProductModel } from "../../../models";

export type DetailRequestPackingWarehouseContextType = {
    detail: CreatePackingRequirementWarehouseModel;


}

export const DetailRequestPackingWarehouseContext = createContext<DetailRequestPackingWarehouseContextType>(
    {
        detail: new CreatePackingRequirementWarehouseModel(),

    }
)

export function useDetailRequestPackingsgWarehousesContext(): DetailRequestPackingWarehouseContextType {
    return useContext(DetailRequestPackingWarehouseContext)
}

interface Iprop {
    children?: React.ReactNode;
    id: any
}

export const DetailRequestPackingsWareHousesContextProvider = observer(({ children, id }: Iprop) => {
    const value = useProviderDetailRequestPackingsWarehouseContext(id)

    return <DetailRequestPackingWarehouseContext.Provider value={value}>
        {children}
    </DetailRequestPackingWarehouseContext.Provider>
})

const useProviderDetailRequestPackingsWarehouseContext = (id): DetailRequestPackingWarehouseContextType => {
    const [detail, setDetail] = useState<CreatePackingRequirementWarehouseModel>(new CreatePackingRequirementWarehouseModel())

    const initData = async (result?: any) => {
        let resDetail = result;
        if (!result)
            resDetail = await getDetailPack(id);
        if (resDetail) {
            detail.id = resDetail.id;
            detail.code = resDetail.code;
            detail.status = resDetail.status;
            detail.reason_type = resDetail.reason_type;
            detail.created_at = resDetail.created_at;
            detail.created_by = resDetail.created_by;
            detail.request_by = resDetail.request_by;
            detail.warehouse = resDetail.warehouse;
            if (resDetail?.items)
            detail.items = resDetail?.items?.map(obj => {
                let p = new ProductPackingReqExtends();
                p.image_ids = obj.image_ids;
                p.id = obj.product_id;
                p.idUpdate = obj.id
                p.name = obj.name;
                p.sku = obj.sku;
                p.request_qty = obj.request_qty;
                p.barcode = obj.barcode;
                p.selected = obj.selected;
                p.counting_units = obj.counting_units;
                p.ingredient_products = obj.products.map(item => {
                    let i = new IngredientProductModel();
                    i.counting_units = item.counting_units
                    i.product_barcode = item.product_barcode;
                    i.product_name = item.product_name
                    i.product_sku = item.product_sku;
                    i.product_image_ids = item.product_image_ids
                    i.quantity = item.quantity
                    return i
                });


                return p
            })
        }

    }
    const getDetailPack = async (id) => {
        let res = await WarehouseAPI.getPackReqDetail(id);
        if (res.Status) {
            return res.Data.data;
        }
        return undefined;
    }

    useEffect(() => {
        initData()
    }, [id])

    return {
        detail: detail

    }
}