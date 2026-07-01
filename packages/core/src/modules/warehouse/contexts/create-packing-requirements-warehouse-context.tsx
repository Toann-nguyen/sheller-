import { observer } from "mobx-react";
import { createContext, useContext, useEffect, useState } from "react";
import { WarehouseAPI } from "../../../based/servers";
import { CreatePackingRequirementWarehouseModel, ProductPackingReqExtends } from "../../../based/servers/params/packing-requirements-warehouse.param";
import { IngredientProductModel, PACKING_REQUIREMENTS_WAREHOUSE_STATUS, ResponseUseCase } from "../../../models";
import { useCoreStores } from "../../../stores";
import { useManagementPackingRequirementsWarehousesContext } from "./management-packing-requirements-context";

export type CreatePackingRequirementsWarehouseContextType = {
    data: CreatePackingRequirementWarehouseModel;
    clearData: () => void
    onCreateNewPackReqDraft: () => void
    getDetailPack: (id: number) => void
    onSaveData: () => Promise<ResponseUseCase<any>>;
    reject: () => Promise<void>

}

export const CreatePackingRequirementsWarehouseContext = createContext<CreatePackingRequirementsWarehouseContextType>(
    {
        data: new CreatePackingRequirementWarehouseModel(),
        clearData: () => { },
        onCreateNewPackReqDraft: () => { },
        getDetailPack: (id: number) => { },
        onSaveData: () => new Promise(() => { }),
        reject: () => new Promise(() => { }),
    }
)

export function useCreatePackingRequirementsgWarehousesContext(): CreatePackingRequirementsWarehouseContextType {
    return useContext(CreatePackingRequirementsWarehouseContext)
}

interface Iprop {
    children?: React.ReactNode;
}

export const CreatePackingRequirementsWareHousesContextProvider = observer(({ children }: Iprop) => {
    const value = useProviderCreatePackingRequirementsWarehouseContext()

    return <CreatePackingRequirementsWarehouseContext.Provider value={value}>
        {children}
    </CreatePackingRequirementsWarehouseContext.Provider>
})

const useProviderCreatePackingRequirementsWarehouseContext = (): CreatePackingRequirementsWarehouseContextType => {
    const [data, setData] = useState<CreatePackingRequirementWarehouseModel>(new CreatePackingRequirementWarehouseModel())
    const { isCreateOrUpdate, itemUpdate, setItemUpdate, setCreateOrUpdate } = useManagementPackingRequirementsWarehousesContext();
    const { sessionStore } = useCoreStores();
    const validate = () => {
        let isChecked = true;
        if (data.request_by?.fullname === undefined) {
            data.err_req_by = "err_req_by";
            isChecked = false;
        }
        if (data.reason_type === undefined || data.reason_type === null) {
            data.err_reason_type = "err_reason_type";
            isChecked = false;
        }
        if (data.warehouse === undefined || data.warehouse === null) {
            data.err_warehouse = " err_warehouse";
            isChecked = false;
        }

        return isChecked;
    }
    const initData = async (result?: any) => {
        let resDetail = result;
        if (!result)
            resDetail = await getDetailPack(data.id);
        if (resDetail) {
            data.id = resDetail.id;
            data.code = resDetail.code;
            data.status = resDetail.status;
            if (resDetail.reason_type)
                data.reason_type = resDetail.reason_type;
            data.created_at = resDetail.created_at;
            data.created_by = resDetail.created_by;
            data.request_by = resDetail.request_by;
            data.warehouse = resDetail.warehouse;
            if (resDetail?.items)
                data.items = resDetail?.items?.map(obj => {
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
        if (isCreateOrUpdate && itemUpdate) {
            data.id = itemUpdate.id;
            initData();
        }
    }, [itemUpdate])

    useEffect(() => {
        if (isCreateOrUpdate && !itemUpdate) {
            onCreateNewPackReqDraft()
        }
    }, [isCreateOrUpdate])

    const onCreateNewPackReqDraft = async () => {
        let param = {
            status: PACKING_REQUIREMENTS_WAREHOUSE_STATUS.STATUS_DRAFT,
            warehouse: {
                id: sessionStore.warehouse_working.id,
                name: sessionStore.warehouse_working.name,
            },
        }
        let resApi = await WarehouseAPI.createPackReq(param);
        if (resApi.Status) {
            initData(resApi.Data.data)
        }
    }

    const onSaveData = async (): Promise<any> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }
        let isChecked = validate();
        if (!isChecked) {
            return res;
        }
        let param: any = {
            code: data.code,
            barcode_url: data.barcode_url,
            request_by: {
                id: data.request_by?.id,
                fullname: data.request_by?.fullname
            },
            reason_type: data.reason_type,
            status: PACKING_REQUIREMENTS_WAREHOUSE_STATUS.STATUS_WAIT_ACCEPTANCE,
            packing_due_date: data.packing_due_date,
            attachments: data.attachments,
            notes: data.notes,
            created_at: data.created_at,
            created_by: {
                id: data.created_by?.id,
                fullname: data.created_by?.fullname
            },
            items: [],
            warehouse: data.warehouse,

        }
        let items: any[] = data.items?.map((item) => {
            let products = item.ingredient_products.map((obj) => {
                let i = new IngredientProductModel();
                i.counting_units = obj.counting_units
                i.product_id = obj.product_id
                i.product_barcode = obj.product_barcode;
                i.product_name = obj.product_name
                i.product_sku = obj.product_sku;
                i.product_image_ids = obj.product_image_ids;
                i.quantity = obj.quantity
                return i

            })
            let p = {
                id: item.idUpdate,
                request_packing_id: data.id,
                product_id: item.id,
                name: item.name,
                sku: item.sku,
                barcode: item.barcode,
                counting_units: item.counting_units,
                request_qty: item.request_qty,
                products: products,
                image_ids: item.image_ids
            }

            return p
        })
        param.items = items

        let resApi = await WarehouseAPI.updatePackReq(data!.id, param);
        if (resApi.Status) {
            res.status = true;
            res.message = resApi.Message;
            return res
        }

        res.message = resApi.Message;
        return res;
    }
    const clearData = () => {
        setItemUpdate(undefined)
        setData(new CreatePackingRequirementWarehouseModel())
        setCreateOrUpdate(false)
    }

    const reject = async () => {
        let resApi = await WarehouseAPI.rejectRequestPacking(data!.id);

    }
    return {
        data: data,
        clearData: clearData,
        onCreateNewPackReqDraft: onCreateNewPackReqDraft,
        getDetailPack: getDetailPack,
        onSaveData: onSaveData,
        reject,
    }
}