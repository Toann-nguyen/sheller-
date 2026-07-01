import { observer } from "mobx-react";
import moment from "moment";
import { createContext, useContext, useEffect, useState } from "react";
import { CreateExportWarehouseModel, EXPORT_TYPE, EXPORT_TYPE_OPTION, PrintExportWarehouseSetting, ProductAPI, ProductExportExtends, WarehouseAPI } from "../../../based/servers";
import { ExportWarehouseModel, INVENTORY_EXPORT_STATUS, REASON_EXPORT_TYPE, REFERENCE_SUBTAB, REFERENCE_TYPE, ResponseUseCase, SHIPPING_TYPE_EXPORT } from "../../../models";
import { useCoreStores } from "../../../stores";
import { useCreateExportHook } from "../hooks/use-create-export-hook";
import { useManagementExportWarehousesContext } from "./management-export-state-context";

interface Iprop {
    children?: React.ReactNode;
}

export type CreateExportWarehouseContextType = {
    data: CreateExportWarehouseModel;
    initData: () => void;
    dataDetail?: ExportWarehouseModel;
    setDataDetail: (value: ExportWarehouseModel) => void;
    onCreateNewExportDraft: () => void;
    onSubmitStep: () => Promise<ResponseUseCase<any>>;
    onSubmitDraft: () => Promise<ResponseUseCase<any>>;
    clearData: () => void;
    addScan: (barcode: string) => Promise<ResponseUseCase<any>>;
    rejectBill: () => Promise<ResponseUseCase<any>>;
    deleteReference: (referenceId: number) => Promise<ResponseUseCase<any>>;
    uploadDocuments: () => Promise<ResponseUseCase<any>>;
    editNameDocument: () => Promise<ResponseUseCase<any>>;
    deleteFileDocument: () => Promise<ResponseUseCase<any>>;
}



export const CreateExportWarehouseContext = createContext<CreateExportWarehouseContextType>(
    {
        data: new CreateExportWarehouseModel(),
        initData: () => { throw "" },
        onCreateNewExportDraft: () => { },
        dataDetail: undefined,
        setDataDetail: (value: ExportWarehouseModel) => { throw "" },
        onSubmitStep: () => new Promise(() => { }),
        onSubmitDraft: () => new Promise(() => { }),
        clearData: () => { throw "" },
        addScan: (barcode) => new Promise(() => { }),
        rejectBill: () => new Promise(() => { }),
        deleteReference: (referenceId) => new Promise(() => { }),
        uploadDocuments: () => new Promise(() => { }),
        editNameDocument: () => new Promise(() => { }),
        deleteFileDocument: () => new Promise(() => { }),
    }

)


export function useCreateExportWarehousesContext(): CreateExportWarehouseContextType {
    return useContext(CreateExportWarehouseContext)
}


export const CreateContextWareHouseProvider = observer(({ children }: Iprop) => {
    const zoomUsValue = useProviderCreateExportWarehouseContext()

    return <CreateExportWarehouseContext.Provider value={zoomUsValue}>{children}</CreateExportWarehouseContext.Provider>
})

const useProviderCreateExportWarehouseContext = (): CreateExportWarehouseContextType => {
    let [data, setData] = useState<CreateExportWarehouseModel>(new CreateExportWarehouseModel())
    let [dataSettingPrint, setDataSettingPrint] = useState<PrintExportWarehouseSetting>(new PrintExportWarehouseSetting())
    const { isCreateOrUpdate, setCreateOrUpdate, itemUpdate, setItemUpdate } = useManagementExportWarehousesContext()
    const { sessionStore } = useCoreStores();
    const { initData, setDataDetail, dataDetail } = useCreateExportHook(data)

    useEffect(() => {
        if (isCreateOrUpdate && itemUpdate) {
            data.id = itemUpdate.id;
            initDataStepOverall();
        }
    }, [itemUpdate])

    useEffect(() => {
        if (data.step === 2) {
            getQuantityProduct();
        }
    }, [data.step])

    const initDataStepOverall = async () => {
        await initData();
        if (data.step === 2 && data.type == EXPORT_TYPE.PACKING) {
            await getQuantityProductInCombo();
        }
    }

    const clearData = () => {
        setItemUpdate(undefined)
        setCreateOrUpdate(undefined)
        let newData = new CreateExportWarehouseModel();
        Object.assign(data, newData);
    }

    useEffect(() => {
        if (isCreateOrUpdate && !itemUpdate) {
            onCreateNewExportDraft()
        }
    }, [isCreateOrUpdate])

    const deleteReference = async (referenceId: number): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }
        if (data?.step === INVENTORY_EXPORT_STATUS.STATUS_NEW && referenceId) {
            let resSub = await onSaveDataStep1('draft', referenceId);
            return resSub;
        }
        return res
    }

    const getQuantityProductInCombo = async () => {
        let products = data.listIngredientProducts
        let productIds =   data.listIngredientProducts.map(x => x.product_id).join(',');
        let res = await WarehouseAPI.getProductsQuantity(productIds, String(data.warehouse.id))
        if (res.Status) {
            if (res.Data.data && res.Data.data.length > 0) {
                let lstTemp: any = [];
                res.Data.data.forEach(item => {
                    let product = products.find(x => x.product_id == item.product_id);
                    let counting_units = product?.counting_units;
                    if (item.qty && item.qty.length && item.qty[0].qty_detail?.available) {
                        let total: number = 0;
                        item.qty[0].qty_detail?.available.forEach((qty: any) => {
                            let unitRate = counting_units?.find(x => x.id == qty.counting_unit_id);
                            total = total + Number(unitRate?.ratio || 1) * qty.qty;
                        })
                        lstTemp.push({
                            product_id: item.product_id,
                            counting_unit_id: counting_units?.[counting_units.length - 1].id,
                            counting_unit_name: counting_units?.[counting_units.length - 1].name,
                            qty: total,
                        })
                    }

                })
                data.quantityInWarehouse = lstTemp;
            }
        }
    }

    const getQuantityProduct = async () => {
        let productIds = ""
        let products: any = [];

        if (data.type === EXPORT_TYPE.TRANSITION && data.reference_subtab === REFERENCE_SUBTAB.TRANSFER_REASON_TYPE_PRODUCT) {
            products = data.dataProductsFromTransition;
            productIds = data.dataProductsFromTransition.map(x => x.product_id).join(',');
        }
        if (data.type === EXPORT_TYPE.CUSTOMER && data.option_type === EXPORT_TYPE_OPTION.CUSTOMER) {
            products = data.dataProducts;
            productIds = data.dataProducts.map(x => x.product_id).join(',');
        }
        if (data.type === EXPORT_TYPE.OTHER || data.type === EXPORT_TYPE.FIX_OTHER) {
            products = data.products;
            productIds = data.products.map(x => x.id).join(',');
        }

        if (data.type === EXPORT_TYPE.PACKING && data.reference_type.includes(REFERENCE_TYPE.REFERENCE_TYPE_ORDER)) {
            products = data.dataProducts;
            productIds = data.dataProducts.map(x => x.product_id).join(',');
        }

        if (data.type === EXPORT_TYPE.PACKING && data.reference_type.includes(REFERENCE_TYPE.REFERENCE_TYPE_PACKING)) {
            products = data.listIngredientProducts;
            productIds = data.listIngredientProducts.map(x => x.product_id).join(',');
        }

        if (data.type === EXPORT_TYPE.PACKING && data.reference_type.includes(REFERENCE_TYPE.REFERENCE_TYPE_REQUEST_PACKING)) {
            products = data.dataProductRefByRequesPacking;
            productIds = data.dataProductRefByRequesPacking.map(x => x.product_id).join(',');
        }

        let res = await WarehouseAPI.getProductsQuantity(productIds, String(data.warehouse.id))
        if (res.Status) {
            if (res.Data.data && res.Data.data.length > 0) {
                let lstTemp: any = [];
                res.Data.data.forEach(item => {
                    let product = products.find(x => x.product_id == item.product_id);
                    let counting_units = product.counting_units;
                    if (item.qty && item.qty.length && item.qty[0].qty_detail?.available) {
                        let total: number = 0;
                        item.qty[0].qty_detail?.available.forEach((qty: any) => {
                            let unitRate = counting_units.find(x => x.id == qty.counting_unit_id);
                            total += unitRate.ratio * qty.qty;
                        })
                        lstTemp.push({
                            product_id: item.product_id,
                            counting_unit_id: counting_units[counting_units.length - 1].id,
                            counting_unit_name: counting_units[counting_units.length - 1].name,
                            qty: total,
                        })
                    }

                })
                data.quantityInWarehouse = lstTemp;
            }
        }
    }

    const onSubmitDraft = async (): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }
        if (data?.step === INVENTORY_EXPORT_STATUS.STATUS_NEW) {
            let resSub = await onSaveDataStep1('draft');
            return resSub;
        }
        if (data?.step === INVENTORY_EXPORT_STATUS.STATUS_IN_PROGRESS) {
            let resSub = await onSaveDataStep2('draft');
            return resSub;
        }
        return res;
    }

    const onCreateNewExportDraft = async () => {
        let param = {
            status: INVENTORY_EXPORT_STATUS.STATUS_DRAFT,
            warehouse: {
                id: sessionStore.warehouse_working.id,
                name: sessionStore.warehouse_working.name
            }
        }
        let resApi = await WarehouseAPI.postInventoryExportLists(param);
        if (resApi.Status) {
            initData(resApi.Data.data)
        }
    }

    const onSaveDataStep1 = async (isDraft, referenceId?: number): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }
        if (data?.id) {
            let param: any = {
                storekeeper: {
                    id: data!.storekeeper?.id,
                    fullname: data!.storekeeper?.fullname,
                },
                export_by: {
                    id: data!.export_by?.id,
                    fullname: data!.export_by?.fullname,
                },
                warehouse: {
                    id: data.warehouse.id,
                    name: data.warehouse.name
                },
                export_at: moment(data.export_at).format('YYYY-MM-DD'),
                reference_type: data.reference_type,
                reference_subtab: data.reference_subtab,
                status: isDraft ? INVENTORY_EXPORT_STATUS.STATUS_NEW : INVENTORY_EXPORT_STATUS.STATUS_IN_PROGRESS,
                items: [],
                reason_type: undefined,
            }
            if (data.type === EXPORT_TYPE.CUSTOMER && data.option_type === EXPORT_TYPE_OPTION.CUSTOMER) {
                param.reason_type = REASON_EXPORT_TYPE.REASON_TYPE_CUSTOMER as any;
            }
            if (data.type === EXPORT_TYPE.CUSTOMER && data.option_type === EXPORT_TYPE_OPTION.SHIPPING) {
                param.reason_type = REASON_EXPORT_TYPE.REASON_TYPE_SHIP_VENDOR as any;
            }
            if (data.type === EXPORT_TYPE.TRANSITION) {
                param.reason_type = REASON_EXPORT_TYPE.REASON_TYPE_STOCK_TRANSFER as any;
            }
            if (data.type === EXPORT_TYPE.PACKING) {
                param.reason_type = REASON_EXPORT_TYPE.REASON_TYPE_PACKING as any;
            }
            if (data.type === EXPORT_TYPE.FIX_OTHER) {
                param.reason_type = REASON_EXPORT_TYPE.REASON_TYPE_ERROR_PROCESSING as any;
            }
            if (data.type === EXPORT_TYPE.OTHER) {
                param.reason_type = REASON_EXPORT_TYPE.REASON_TYPE_OTHER as any;
            }

            if (data.type === EXPORT_TYPE.CUSTOMER && data.option_type === EXPORT_TYPE_OPTION.CUSTOMER) {
                let products: any = [];
                data.orders_selected.forEach(item => {
                    item.sales_order_items?.forEach((p) => {
                        let obj = {
                            "id": p.id_update,
                            "product_id": p.product_id,
                            "name": p.name,
                            "sku": p.sku,
                            "barcode": p.barcode,
                            "discount": p.discount,
                            "image_ids": p.image_ids,
                            "counting_units": p.counting_units,
                            "expected_qty": p.quantity?.map(el => {
                                return {
                                    "qty": el.qty_ordered,
                                    "counting_unit_id": el.counting_unit_id,
                                    "counting_unit_name": el.counting_unit_name,
                                    "price": el.real_price
                                }
                            }),
                            "taxes": p.taxes,
                            "order_id": item.id,
                        }
                        products.push(obj);
                    })
                })
                param.items = products

                param.customer_id = data.customer?.id;
                param.customer_info = {
                    "id": data.customer?.id,
                    "name": data.customer?.fullname,
                    "phone_number": data.customer?.phone_number,
                    "address": data.customer?.address
                };
                param.order_ids = data.orders_selected.map(e => e.id);
                param.order_info = data.orders_selected.map(el => {
                    return {
                        "id": el.id,
                        "code": el.code,
                        "created_at": el.created_at,
                        "created_by_name": el.created_by_name,
                        "created_by_id": el.created_by_id,
                        "status": el.status,
                        "grand_total": el.grand_total,
                        "discount_amount": el.discount_amount,
                        "taxes": null,
                        "tax_total": null,
                        "value_total": el.value_total
                    }
                });
                param.ship_by_vendor_id = undefined;
                param.ship_by_vendor_info = undefined;
                param.shipping_type = undefined
                param.ship_by_user_id = undefined;
                param.ship_by_user_info = undefined;
                param.shipping_fee = undefined;
                param.to_warehouse_received_by_id = undefined;
                param.transfer_to_warehouse_info = undefined;
                param.transfer_list_ids = undefined;
                param.transfer_list_info = undefined;
                param.transfer_to_warehouse_id = undefined;
                param.packing_by_id = undefined;
                param.packing_by_name = undefined;
                param.packing_due_date = undefined;
                param.notes = undefined;
                param.request_packing_ids = undefined;
                param.request_packing_info = undefined;
                param.packing_list_ids = undefined;
                param.packing_list_info = undefined;
                param.receive_by = undefined
                param.receive_due_date = undefined
            }

            if (data.type === EXPORT_TYPE.CUSTOMER && data.option_type === EXPORT_TYPE_OPTION.SHIPPING) {
                let products: any = [];
                data.packages.forEach(p => {
                    let obj = {
                        "id": p.id_update,
                        "package_id": p.id,
                        "code": p.package_code,
                        "notes": undefined,
                        "order_id": p.order_id,
                        "order_info": {
                            "id": p.order_info?.id,
                            "code": p.order_info?.code,
                            "created_at": p.order_info?.created_at
                        },
                        "package_info": {
                            "id": p?.id,
                            "code": p?.code,
                            "order_id": p?.order_id,
                            "order_info": {
                                "id": p?.order_info?.id,
                                "code": p?.order_info?.code,
                                "created_at": p?.order_info?.created_at
                            },
                            "warehouse": {
                                "id": p?.warehouse?.id,
                                "name": p?.warehouse?.name
                            },
                            "status": p.specification_id,
                            "template": {
                                "id": p?.template_id,
                                "name": p?.template_name
                            },
                            "specification": {
                                "id": p?.specification_id,
                                "name": p?.specification_name
                            },
                            "material": {
                                "id": p?.material_id,
                                "name": p?.material_name
                            },
                            "real_fee": p.real_fee,
                            "long": p?.long,
                            "width": p?.width,
                            "height": p?.height,
                            "weight": p?.weight,
                            "products": p?.products,
                            "shipping_address": p?.shipping_address,
                            "transport_code": p.transport_code ? p.transport_code : undefined
                        }
                    }
                    products.push(obj);
                })

                param.items = products
                param.ship_by_vendor_id = data.ship_by_vendor_info?.id;
                param.ship_by_vendor_info = {
                    "id": data.ship_by_vendor_info?.id,
                    "code": data.ship_by_vendor_info?.code,
                    "name": data.ship_by_vendor_info?.name,
                    "owner_name": data.ship_by_vendor_info?.owner_name,
                    "business_code": data.ship_by_vendor_info?.business_code,
                    "contact_name": data.ship_by_vendor_info?.contact_name,
                    "email": data.ship_by_vendor_info?.email,
                    "phone_number": data.ship_by_vendor_info?.phone_number,
                    "is_active": data.ship_by_vendor_info?.is_active,
                    "is_integrated": data.ship_by_vendor_info?.is_integrated,
                    "address": data.ship_by_vendor_info?.address,
                    "image_ids": data.ship_by_vendor_info?.image_ids,
                    "created_at": data.ship_by_vendor_info?.created_at,
                }
                param.shipping_fee = data.shipping_fee;

                param.customer_id = undefined;
                param.customer_info = undefined;
                param.order_ids = undefined;
                param.order_info = undefined;
                param.shipping_type = undefined
                param.ship_by_user_id = undefined;
                param.ship_by_user_info = undefined;
                param.to_warehouse_received_by_id = undefined;
                param.transfer_to_warehouse_info = undefined;
                param.transfer_list_ids = undefined;
                param.transfer_list_info = undefined;
                param.transfer_to_warehouse_id = undefined
                param.packing_by_id = undefined;
                param.packing_by_name = undefined;
                param.packing_due_date = undefined;
                param.notes = undefined;
                param.request_packing_ids = undefined;
                param.request_packing_info = undefined;
                param.packing_list_ids = undefined;
                param.packing_list_info = undefined;
                param.receive_by = undefined
                param.receive_due_date = undefined
            }

            if (data.type === EXPORT_TYPE.TRANSITION && data.reference_subtab == REFERENCE_SUBTAB.TRANSFER_REASON_TYPE_PRODUCT) {
                let products: any = [];
                data.data_transfer?.filter(el => el != referenceId).forEach(transferBill => {
                    transferBill.items?.forEach((p) => {
                        let obj = {
                            "id": p.id_update,
                            "product_id": p.id,
                            "transfer_list_id": transferBill.id,
                            "name": p.name,
                            "sku": p.sku,
                            "barcode": p.barcode,
                            "image_ids": p.image_ids,
                            "counting_units": p.counting_units,
                            "expected_qty": p.qty_export?.map(el => {
                                return {
                                    "qty": el.quantity,
                                    "counting_unit_id": el.unit?.id,
                                    "counting_unit_name": el.unit?.name
                                }
                            }),
                        }
                        products.push(obj);
                    })
                })
                param.items = products;

                param.shipping_type = data.shipping_type
                if (data.shipping_type == SHIPPING_TYPE_EXPORT.SHIPPING_TYPE_SHIP_VENDOR) {
                    param.ship_by_user_id = null
                    param.ship_by_user_info = null
                    param.ship_by_vendor_id = data.ship_by_vendor_info?.id;
                    param.ship_by_vendor_info = {
                        "id": data.ship_by_vendor_info?.id,
                        "code": data.ship_by_vendor_info?.code,
                        "name": data.ship_by_vendor_info?.name,
                        "owner_name": data.ship_by_vendor_info?.owner_name,
                        "business_code": data.ship_by_vendor_info?.business_code,
                        "contact_name": data.ship_by_vendor_info?.contact_name,
                        "email": data.ship_by_vendor_info?.email,
                        "phone_number": data.ship_by_vendor_info?.phone_number,
                        "is_active": data.ship_by_vendor_info?.is_active,
                        "is_integrated": data.ship_by_vendor_info?.is_integrated,
                        "address": data.ship_by_vendor_info?.address,
                        "image_ids": data.ship_by_vendor_info?.image_ids,
                        "created_at": data.ship_by_vendor_info?.created_at,
                    }
                }
                if (data.shipping_type == SHIPPING_TYPE_EXPORT.SHIPPING_TYPE_WAREHOUSE_USER) {
                    param.ship_by_vendor_id = null;
                    param.ship_by_vendor_info = null
                    param.ship_by_user_id = data.ship_by_user_info?.id;
                    param.ship_by_user_info = {
                        "id": data.ship_by_user_info?.id,
                        "fullname": data.ship_by_user_info?.fullname,
                        "phone_number": data.ship_by_user_info?.phone_number,
                        "warehouse_id": data.warehouse.id,
                        "warehouse_name": data.warehouse.name,
                    };
                }
                param.shipping_fee = data.shipping_fee;
                param.transfer_to_warehouse_id = data.warehouse_import?.id;
                param.to_warehouse_received_by_id = data.user_import?.id;
                param.transfer_to_warehouse_info = {
                    "id": data.warehouse_import?.id,
                    "name": data.warehouse_import?.name,
                    "managed_by": {
                        "id": data.warehouse_import?.managed_by?.id,
                        "fullname": data.warehouse_import?.managed_by?.fullname
                    },
                    "phone_number": data.warehouse_import?.phone_number,
                    "address": data.warehouse_import?.address,
                    "description": undefined,
                    "province": {
                        "id": data.warehouse_import?.province?.id,
                        "name": data.warehouse_import?.province?.name,
                        "gso_id": undefined
                    },
                    "district": {
                        "id": data.warehouse_import?.district?.id,
                        "name": data.warehouse_import?.district?.name,
                        "gso_id": undefined
                    },
                    "ward": {
                        "id": data.warehouse_import?.ward?.id,
                        "name": data.warehouse_import?.ward?.name,
                        "gso_id": undefined
                    },
                    "created_at": data.warehouse_import?.created_at
                }
                param.transfer_list_ids = data.data_transfer?.filter(el => el.id != referenceId).filter(x => x.id != null)?.map(e => e.id);
                param.transfer_list_info = data.data_transfer?.filter(el => el.id != referenceId).filter(x => x.id != null)?.map(el => {
                    return {
                        "id": el.id,
                        "code": el.code,
                        "created_at": el.created_at
                    }
                })

                param.customer_id = undefined;
                param.customer_info = undefined;
                param.order_ids = undefined;
                param.order_info = undefined;
                param.packing_by_id = undefined;
                param.packing_by_name = undefined;
                param.packing_due_date = undefined;
                param.notes = undefined;
                param.request_packing_ids = undefined;
                param.request_packing_info = undefined;
                param.packing_list_ids = undefined;
                param.packing_list_info = undefined;
                param.receive_by = undefined
                param.receive_due_date = undefined
            }

            if (data.type === EXPORT_TYPE.TRANSITION && data.reference_subtab == REFERENCE_SUBTAB.TRANSFER_REASON_TYPE_PACKAGE) {
                let products: any = [];
                data.data_transfer?.filter(el => el != referenceId).forEach(transferBill => {
                    transferBill.items?.forEach((p) => {
                        let obj = {
                            "id": p.id_update,
                            "package_id": p.id,
                            "transfer_list_id": transferBill.id,
                            "code": p.code,
                            "notes": undefined,
                            "order_id": p.order_id,
                            "order_info": {
                                "id": p.order_info?.id,
                                "code": p.order_info?.code,
                                "created_at": p.order_info?.created_at
                            },
                            "package_info": {
                                "id": p?.id,
                                "code": p?.code,
                                "order_id": p?.order_id,
                                "order_info": {
                                    "id": p?.order_info?.id,
                                    "code": p?.order_info?.code,
                                    "created_at": p?.order_info?.created_at
                                },
                                "warehouse": {
                                    "id": p?.warehouse?.id,
                                    "name": p?.warehouse?.name
                                },
                                "status": p.status,
                                "template": {
                                    id: p.template_id,
                                    name: p.template_name
                                },
                                "specification": {
                                    id: p.specification_id,
                                    name: p.specification_name
                                },
                                "material": {
                                    id: p.material_id,
                                    name: p.material_name
                                },
                                "long": p?.long,
                                "width": p?.width,
                                "height": p?.height,
                                "weight": p?.weight,
                                "products": p?.products,
                                "shipping_address": p?.shipping_address,
                            }
                        }
                        products.push(obj);
                    })
                })
                param.items = products;

                param.shipping_type = data.shipping_type
                if (data.shipping_type == SHIPPING_TYPE_EXPORT.SHIPPING_TYPE_SHIP_VENDOR) {
                    param.ship_by_user_id = null
                    param.ship_by_user_info = null
                    param.ship_by_vendor_id = data.ship_by_vendor_info?.id;
                    param.ship_by_vendor_info = {
                        "id": data.ship_by_vendor_info?.id,
                        "code": data.ship_by_vendor_info?.code,
                        "name": data.ship_by_vendor_info?.name,
                        "owner_name": data.ship_by_vendor_info?.owner_name,
                        "business_code": data.ship_by_vendor_info?.business_code,
                        "contact_name": data.ship_by_vendor_info?.contact_name,
                        "email": data.ship_by_vendor_info?.email,
                        "phone_number": data.ship_by_vendor_info?.phone_number,
                        "is_active": data.ship_by_vendor_info?.is_active,
                        "is_integrated": data.ship_by_vendor_info?.is_integrated,
                        "address": data.ship_by_vendor_info?.address,
                        "image_ids": data.ship_by_vendor_info?.image_ids,
                        "created_at": data.ship_by_vendor_info?.created_at,
                    }
                }
                if (data.shipping_type == SHIPPING_TYPE_EXPORT.SHIPPING_TYPE_WAREHOUSE_USER) {
                    param.ship_by_vendor_id = null;
                    param.ship_by_vendor_info = null
                    param.ship_by_user_id = data.ship_by_user_info?.id;
                    param.ship_by_user_info = {
                        "id": data.ship_by_user_info?.id,
                        "fullname": data.ship_by_user_info?.fullname,
                        "phone_number": data.ship_by_user_info?.phone_number,
                        "warehouse_id": data.warehouse.id,
                        "warehouse_name": data.warehouse.name,
                    };
                }
                param.shipping_fee = data.shipping_fee;
                param.transfer_to_warehouse_id = data.warehouse_import?.id;
                param.to_warehouse_received_by_id = data.user_import?.id;
                param.transfer_to_warehouse_info = {
                    "id": data.warehouse_import?.id,
                    "name": data.warehouse_import?.name,
                    "managed_by": {
                        "id": data.warehouse_import?.managed_by?.id,
                        "fullname": data.warehouse_import?.managed_by?.fullname
                    },
                    "phone_number": data.warehouse_import?.phone_number,
                    "address": data.warehouse_import?.address,
                    "description": undefined,
                    "province": {
                        "id": data.warehouse_import?.province?.id,
                        "name": data.warehouse_import?.province?.name,
                        "gso_id": undefined
                    },
                    "district": {
                        "id": data.warehouse_import?.district?.id,
                        "name": data.warehouse_import?.district?.name,
                        "gso_id": undefined
                    },
                    "ward": {
                        "id": data.warehouse_import?.ward?.id,
                        "name": data.warehouse_import?.ward?.name,
                        "gso_id": undefined
                    },
                    "created_at": data.warehouse_import?.created_at
                }
                param.transfer_list_ids = data.data_transfer?.filter(el => el.id != referenceId).filter(x => x.id != null)?.map(e => e.id);
                param.transfer_list_info = data.data_transfer?.filter(el => el.id != referenceId).filter(x => x.id != null)?.map(el => {
                    return {
                        "id": el.id,
                        "code": el.code,
                        "created_at": el.created_at
                    }
                });

                param.items = products;
                param.customer_id = undefined;
                param.customer_info = undefined;
                param.order_ids = undefined;
                param.order_info = undefined;
                param.packing_by_id = undefined;
                param.packing_by_name = undefined;
                param.packing_due_date = undefined;
                param.notes = undefined;
                param.request_packing_ids = undefined;
                param.request_packing_info = undefined;
                param.packing_list_ids = undefined;
                param.packing_list_info = undefined;
                param.receive_by = undefined
                param.receive_due_date = undefined
            }

            if (data.type === EXPORT_TYPE.PACKING && data.reference_type.includes(REFERENCE_TYPE.REFERENCE_TYPE_ORDER)) {
                let products: any = [];
                data.orders_selected.forEach(item => {
                    item.sales_order_items?.forEach((p) => {
                        let obj = {
                            "id": p.id_update,
                            "product_id": p.product_id,
                            "name": p.name,
                            "sku": p.sku,
                            "barcode": p.barcode,
                            "image_ids": p.image_ids,
                            "counting_units": p.counting_units,
                            "expected_qty": p.quantity?.map(el => {
                                return {
                                    "qty": el.qty_ordered,
                                    "counting_unit_id": el.counting_unit_id,
                                    "counting_unit_name": el.counting_unit_name,
                                }
                            }),
                            "order_id": item.id,
                        }
                        products.push(obj);
                    })
                })
                param.items = products;
                param.order_ids = data.orders_selected.map(e => e.id);
                param.order_info = data.orders_selected.map(el => {
                    return {
                        "id": el.id,
                        "code": el.code,
                        "created_at": el.created_at,
                        "created_by_id": el.created_by_id,
                        "created_by_name": el.created_by_name,
                        "discount_amount": null,
                        "taxes": null,
                        "tax_total": null,
                        "value_total": null
                    }
                })
                param.packing_by_id = data.packing_by?.id;
                param.packing_by_name = data.packing_by?.fullname;
                param.packing_due_date = moment(data.packing_due_date).format('YYYY-MM-DD');
                param.notes = data.notes;

                param.customer_id = undefined;
                param.customer_info = undefined;
                param.ship_by_vendor_info = undefined;
                param.shipping_type = undefined
                param.ship_by_user_id = undefined;
                param.ship_by_user_info = undefined;
                param.ship_by_vendor_id = undefined;
                param.shipping_fee = undefined;
                param.to_warehouse_received_by_id = undefined;
                param.transfer_to_warehouse_info = undefined;
                param.transfer_list_ids = undefined;
                param.transfer_list_info = undefined;
                param.transfer_to_warehouse_id = undefined
                param.request_packing_ids = undefined;
                param.request_packing_info = undefined;
                param.packing_list_ids = undefined;
                param.packing_list_info = undefined;
                param.receive_by = undefined
                param.receive_due_date = undefined
            }

            if (data.type === EXPORT_TYPE.PACKING && data.reference_type.includes(REFERENCE_TYPE.REFERENCE_TYPE_REQUEST_PACKING)) {
                let products: any = [];
                data.data_request_packing?.forEach(item => {
                    item.products?.forEach((p) => {
                        let obj = {
                            "id": p.id_update,
                            "product_id": p.product_id || p.id,
                            "name": p.name,
                            "sku": p.sku,
                            "barcode": p.barcode,
                            "image_ids": p.image_ids,
                            "counting_units": p.counting_units,
                            "expected_qty": p.qty_export?.map(el => {
                                return {
                                    "qty": el.quantity,
                                    "counting_unit_id": el.unit?.id,
                                    "counting_unit_name": el.unit?.name,
                                }
                            }),
                            "request_packing_id": item.id,
                        }
                        products.push(obj);
                    })
                })
                param.items = products;
                param.request_packing_ids = data?.data_request_packing?.map(e => e.id);
                param.request_packing_info = data.data_request_packing?.map(el => {
                    return {
                        "id": el.id,
                        "code": el.code,
                        "created_at": el.created_at,
                        "created_by": {
                            id: el.created_by.id,
                            fullname: el.created_by.fullname
                        }
                    }
                })
                param.packing_by_id = data.packing_by?.id;
                param.packing_by_name = data.packing_by?.fullname;
                param.packing_due_date = moment(data.packing_due_date).format('YYYY-MM-DD');
                param.notes = data.notes;

                param.customer_id = undefined;
                param.customer_info = undefined;
                param.order_ids = undefined;
                param.order_info = undefined;
                param.ship_by_vendor_info = undefined;
                param.shipping_type = undefined
                param.ship_by_user_id = undefined;
                param.ship_by_user_info = undefined;
                param.ship_by_vendor_id = undefined;
                param.shipping_fee = undefined;
                param.to_warehouse_received_by_id = undefined;
                param.transfer_to_warehouse_info = undefined;
                param.transfer_list_ids = undefined;
                param.transfer_list_info = undefined;
                param.transfer_to_warehouse_id = undefined
                param.packing_list_ids = undefined;
                param.packing_list_info = undefined;
                param.receive_by = undefined
                param.receive_due_date = undefined
            }

            if (data.type === EXPORT_TYPE.PACKING && data.reference_type.includes(REFERENCE_TYPE.REFERENCE_TYPE_PACKING)) {
                let products: any = [];
                data.data_packing_bill?.forEach(item => {
                    item.products?.forEach((p) => {
                        let obj = {
                            "id": p.id_update,
                            "product_id": p.product_id || p.id,
                            "name": p.name,
                            "sku": p.sku,
                            "barcode": p.barcode,
                            "image_ids": p.image_ids,
                            "counting_units": p.counting_units,
                            "expected_qty": p.qty_export?.map(el => {
                                return {
                                    "qty": el.quantity,
                                    "counting_unit_id": el.unit?.id,
                                    "counting_unit_name": el.unit?.name,
                                }
                            }),
                            "packing_list_id": item.id,
                        }
                        products.push(obj);
                    })
                })
                param.items = products;
                param.packing_list_ids = data?.data_packing_bill?.map(e => e.id);
                param.packing_list_info = data.data_packing_bill?.map(el => {
                    return {
                        "id": el.id,
                        "code": el.code,
                        "created_at": el.created_at,
                        "created_by": {
                            id: el.created_by?.id,
                            fullname: el.created_by?.fullname
                        }
                    }
                })
                param.packing_by_id = data.packing_by?.id;
                param.packing_by_name = data.packing_by?.fullname;
                param.packing_due_date = moment(data.packing_due_date).format('YYYY-MM-DD');
                param.notes = data.notes;

                param.customer_id = undefined;
                param.customer_info = undefined;
                param.order_ids = undefined;
                param.order_info = undefined;
                param.ship_by_vendor_info = undefined;
                param.shipping_type = undefined
                param.ship_by_user_id = undefined;
                param.ship_by_user_info = undefined;
                param.ship_by_vendor_id = undefined;
                param.shipping_fee = undefined;
                param.to_warehouse_received_by_id = undefined;
                param.transfer_to_warehouse_info = undefined;
                param.transfer_list_ids = undefined;
                param.transfer_list_info = undefined;
                param.transfer_to_warehouse_id = undefined
                param.request_packing_ids = undefined;
                param.request_packing_info = undefined;
                param.receive_by = undefined
                param.receive_due_date = undefined
            }

            if (data.type === EXPORT_TYPE.OTHER || data.type === EXPORT_TYPE.FIX_OTHER) {
                let products: any = [];
                data.products.forEach((p) => {
                    let obj = {
                        "name": p.name,
                        "sku": p.sku,
                        "barcode": p.barcode,
                        "image_ids": p.image_ids,
                        "id": p.id_update,
                        "counting_units": p.counting_units,
                        "expected_qty": p.qty_export?.map(el => {
                            return {
                                "qty": el.quantity,
                                "counting_unit_id": el.unit?.id,
                                "counting_unit_name": el.unit?.name
                            }
                        }),
                        "product_id": p.product_id || p.id
                    }
                    products.push(obj);
                })
                param.items = products;
                param.receive_by = {
                    "id": data.receive_by?.id,
                    "fullname": data.receive_by?.fullname
                };
                param.receive_due_date = moment(data.receive_due_date).format('YYYY-MM-DD');
                param.notes = data.notes;
                param.customer_id = undefined;
                param.customer_info = undefined;
                param.order_ids = undefined;
                param.order_info = undefined;
                param.ship_by_vendor_info = undefined;
                param.shipping_type = undefined
                param.ship_by_user_id = undefined;
                param.ship_by_user_info = undefined;
                param.ship_by_vendor_id = undefined;
                param.shipping_fee = undefined;
                param.to_warehouse_received_by_id = undefined;
                param.transfer_to_warehouse_info = undefined;
                param.transfer_list_ids = undefined;
                param.transfer_list_info = undefined;
                param.transfer_to_warehouse_id = undefined
                param.packing_by_id = undefined;
                param.packing_by_name = undefined;
                param.packing_due_date = undefined;
                param.request_packing_ids = undefined;
                param.request_packing_info = undefined;
                param.packing_list_ids = undefined;
                param.packing_list_info = undefined;
            }

            let resApi = await WarehouseAPI.updateDetailInventoryExportLists(data!.id, param);
            if (resApi.Status) {
                initData();
                res.status = true;
                res.message = resApi.Message;
                return res
            }
            res.message = resApi.Message;
            return res;
        }
        return res;
    }

    const onSaveDataStep2 = async (isDraft): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }

        if (data?.id) {
            let param: any = {
                ...dataDetail,
                status: isDraft ? INVENTORY_EXPORT_STATUS.STATUS_IN_PROGRESS : INVENTORY_EXPORT_STATUS.STATUS_FINISHED

            }
            if (data.type === EXPORT_TYPE.CUSTOMER && data.option_type === EXPORT_TYPE_OPTION.CUSTOMER) {
                let products: any = [];
                data.orders_selected.forEach(item => {
                    item.sales_order_items?.forEach((p) => {
                        let obj = {
                            "id": p.id_update,
                            "product_id": p.product_id,
                            "name": p.name,
                            "sku": p.sku,
                            "barcode": p.barcode,
                            "discount": p.discount,
                            "image_ids": p.image_ids,
                            "counting_units": p.counting_units,
                            "expected_qty": p.quantity?.map(el => {
                                return {
                                    "qty": el.qty_ordered,
                                    "counting_unit_id": el.counting_unit_id,
                                    "counting_unit_name": el.counting_unit_name,
                                    "price": el.real_price
                                }
                            }),
                            "real_qty_exported": p.real_qty_export?.map(el => {
                                return {
                                    "qty": el.quantity,
                                    "counting_unit_id": el.unit?.id,
                                    "counting_unit_name": el.unit?.name,
                                    "price": el.price
                                }
                            }),
                            "taxes": p.taxes,
                            "quality": p.quality_export,
                            "order_id": item.id,
                        }
                        products.push(obj);
                    })
                })
                param.items = products
            }

            if (data.type === EXPORT_TYPE.CUSTOMER && data.option_type === EXPORT_TYPE_OPTION.SHIPPING) {
                let products: any = [];
                data.packages.forEach(p => {
                    let obj = {
                        "id": p.id_update,
                        "package_id": p.id,
                        "quality": p.quality,
                        "code": p.code,
                        "notes": undefined,
                        "order_id": p.order_id,
                        "order_info": {
                            "id": p.order_info?.id,
                            "code": p.order_info?.code,
                            "created_at": p.order_info?.created_at
                        },
                        "package_info": {
                            "id": p?.id,
                            "code": p?.code,
                            "order_id": p?.order_id,
                            "order_info": {
                                "id": p?.order_info?.id,
                                "code": p?.order_info?.code,
                                "created_at": p?.order_info?.created_at
                            },
                            "warehouse": {
                                "id": p?.warehouse?.id,
                                "name": p?.warehouse?.name
                            },
                            "status": p.specification_id,
                            "template": {
                                "id": p?.template_id,
                                "name": p?.template_name
                            },
                            "specification": {
                                "id": p?.specification_id,
                                "name": p?.specification_name
                            },
                            "material": {
                                "id": p?.material_id,
                                "name": p?.material_name
                            },
                            "long": p?.long,
                            "width": p?.width,
                            "height": p?.height,
                            "weight": p?.weight,
                            "products": p?.products,
                            "shipping_address": p?.shipping_address,
                            "transport_code": p.transport_code ? p.transport_code : undefined
                        }
                    }
                    products.push(obj);
                })
                param.items = products
            }

            if (data.type === EXPORT_TYPE.TRANSITION && data.reference_subtab == REFERENCE_SUBTAB.TRANSFER_REASON_TYPE_PRODUCT) {
                let products: any = [];
                data.data_transfer?.forEach(transferBill => {
                    transferBill.items?.forEach((p) => {
                        let obj = {
                            "id": p.id_update,
                            "product_id": p.product_id,
                            "transfer_list_id": transferBill.id,
                            "name": p.name,
                            "quality": p.quality_export,
                            "sku": p.sku,
                            "barcode": p.barcode,
                            "image_ids": p.image_ids,
                            "counting_units": p.counting_units,
                            "expected_qty": p.qty_export?.map(el => {
                                return {
                                    "qty": el.quantity,
                                    "counting_unit_id": el.unit?.id,
                                    "counting_unit_name": el.unit?.name
                                }
                            }),
                            "real_qty_exported": p.real_qty_export?.map(el => {
                                return {
                                    "qty": el.quantity,
                                    "counting_unit_id": el.unit?.id,
                                    "counting_unit_name": el.unit?.name
                                }
                            }),
                        }
                        products.push(obj);
                    })
                })
                param.items = products;
                // param.shipping_fee = data.shipping_fee;
                // param.transfer_list_ids = data.data_transfer?.filter(x => x.id != null)?.map(e => e.id);
            }

            if (data.type === EXPORT_TYPE.TRANSITION && data.reference_subtab == REFERENCE_SUBTAB.TRANSFER_REASON_TYPE_PACKAGE) {
                let products: any = [];
                data.data_transfer?.forEach(transferBill => {
                    transferBill.items?.forEach((p) => {
                        let obj = {
                            "id": p.id_update,
                            "package_id": p.id,
                            "quality": p.quality,
                            "transfer_list_id": transferBill.id,
                            "code": p.code,
                            "notes": undefined,
                            "order_id": p.order_id,
                            "order_info": {
                                "id": p.order_info?.id,
                                "code": p.order_info?.code,
                                "created_at": p.order_info?.created_at
                            },
                            "package_info": {
                                "id": p?.id,
                                "code": p?.code,
                                "order_id": p?.order_id,
                                "order_info": {
                                    "id": p?.order_info?.id,
                                    "code": p?.order_info?.code,
                                    "created_at": p?.order_info?.created_at
                                },
                                "warehouse": {
                                    "id": p?.warehouse?.id,
                                    "name": p?.warehouse?.name
                                },
                                "status": undefined,
                                "template": undefined,
                                "specification": undefined,
                                "material": undefined,
                                "long": p?.long,
                                "width": p?.width,
                                "height": p?.height,
                                "weight": p?.weight,
                                "products": p?.products,
                                "shipping_address": p?.shipping_address,
                            }
                        }
                        products.push(obj);
                    })
                })
                param.items = products;
                // param.shipping_fee = data.shipping_fee;
                // param.transfer_list_ids = data.data_transfer?.filter(x => x.id != null)?.map(e => e.id);
            }

            if (data.type === EXPORT_TYPE.PACKING && data.reference_type.includes(REFERENCE_TYPE.REFERENCE_TYPE_ORDER)) {
                let products: any = [];
                data.orders_selected.forEach(item => {
                    item.sales_order_items?.forEach((p) => {
                        let obj = {
                            "id": p.id_update,
                            "product_id": p.product_id,
                            "name": p.name,
                            "sku": p.sku,
                            "barcode": p.barcode,
                            "image_ids": p.image_ids,
                            "counting_units": p.counting_units,
                            "expected_qty": p.quantity?.map(el => {
                                return {
                                    "qty": el.qty_ordered,
                                    "counting_unit_id": el.counting_unit_id,
                                    "counting_unit_name": el.counting_unit_name,
                                }
                            }),
                            "real_qty_exported": p.real_qty_export?.map(el => {
                                return {
                                    "qty": el.quantity,
                                    "counting_unit_id": el.unit?.id,
                                    "counting_unit_name": el.unit?.name
                                }
                            }),
                            "quality": p.quality_export,
                            "order_id": item.id,
                        }
                        products.push(obj);
                    })
                })
                param.items = products
            }

            if (data.type === EXPORT_TYPE.PACKING && data.reference_type.includes(REFERENCE_TYPE.REFERENCE_TYPE_REQUEST_PACKING)) {
                let products: any = [];
                data.data_request_packing?.forEach(item => {
                    item.products?.forEach((p) => {
                        let obj = {
                            "id": p.id_update,
                            "product_id": p.product_id || p.id,
                            "name": p.name,
                            "sku": p.sku,
                            "barcode": p.barcode,
                            "image_ids": p.image_ids,
                            "counting_units": p.counting_units,
                            "expected_qty": p.qty_export?.map(el => {
                                return {
                                    "qty": el.quantity,
                                    "counting_unit_id": el.unit?.id,
                                    "counting_unit_name": el.unit?.name,
                                }
                            }),
                            "real_qty_exported": p.real_qty_export?.map(el => {
                                return {
                                    "qty": el.quantity,
                                    "counting_unit_id": el.unit?.id,
                                    "counting_unit_name": el.unit?.name
                                }
                            }),
                            "quality": p.quality_export,
                            "request_packing_id": item.id,
                            "ingredient_products": p.ingredient_products
                        }
                        products.push(obj);
                    })
                })
                param.items = products
            }

            if (data.type === EXPORT_TYPE.PACKING && data.reference_type.includes(REFERENCE_TYPE.REFERENCE_TYPE_PACKING)) {
                let products: any = [];
                data.data_packing_bill?.forEach(item => {
                    item.products?.forEach((p) => {
                        let obj = {
                            "id": p.id_update,
                            "product_id": p.product_id,
                            "name": p.name,
                            "sku": p.sku,
                            "barcode": p.barcode,
                            "image_ids": p.image_ids,
                            "counting_units": p.counting_units,
                            "expected_qty": p.qty_export?.map(el => {
                                return {
                                    "qty": el.quantity,
                                    "counting_unit_id": el.unit?.id,
                                    "counting_unit_name": el.unit?.name,
                                }
                            }),
                            "real_qty_exported": p.real_qty_export?.map(el => {
                                return {
                                    "qty": el.quantity,
                                    "counting_unit_id": el.unit?.id,
                                    "counting_unit_name": el.unit?.name
                                }
                            }),
                            "quality": p.quality_export,
                            "packing_list_id": item.id,
                            "ingredient_products": p.ingredient_products
                        }
                        products.push(obj);
                    })
                })
                param.items = products
            }

            if (data.type === EXPORT_TYPE.OTHER || data.type === EXPORT_TYPE.FIX_OTHER) {
                let products: any = [];
                data.products.forEach((p) => {
                    let obj = {
                        "name": p.name,
                        "sku": p.sku,
                        "barcode": p.barcode,
                        "image_ids": p.image_ids,
                        "id": p.id_update,
                        "counting_units": p.counting_units,
                        "expected_qty": p.qty_export?.map(el => {
                            return {
                                "qty": el.quantity,
                                "counting_unit_id": el.unit?.id,
                                "counting_unit_name": el.unit?.name
                            }
                        }),
                        "real_qty_exported": p.real_qty_export?.map(el => {
                            return {
                                "qty": el.quantity,
                                "counting_unit_id": el.unit?.id,
                                "counting_unit_name": el.unit?.name
                            }
                        }),
                        "quality": p.quality_export,
                        "product_id": p.product_id || p.id,
                        "notes": p.note
                    }
                    products.push(obj);
                })
                param.items = products
            }

            let resApi = await WarehouseAPI.updateDetailInventoryExportLists(data!.id, param);
            if (resApi.Status) {
                initData();
                res.status = true;
                res.message = resApi.Message;
                return res;
            }
            res.message = resApi.Message;
            return res;
        }
        return res;
    }

    const onSubmitStep = async (): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }
        if (data?.step === INVENTORY_EXPORT_STATUS.STATUS_NEW) {
            let resSub = await onSaveDataStep1(undefined);
            return resSub;
        }
        if (data?.step === INVENTORY_EXPORT_STATUS.STATUS_IN_PROGRESS) {
            let resSub = await onSaveDataStep2(undefined);
            return resSub;
        }
        return res;
    }

    const rejectBill = async (): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }
        let resApi = await WarehouseAPI.rejectInventoryExportBill(data!.id,);
        if (resApi.Status) {
            res.status = true;
        }
        return res;
    }

    const addScan = async (barcode) => {
        let uc = new ResponseUseCase()
        uc.status = true;
        if (data.type === EXPORT_TYPE.TRANSITION) {
            if (data.reference_subtab === REFERENCE_SUBTAB.TRANSFER_REASON_TYPE_PRODUCT) {
                let param = {
                    query: barcode
                }
                let res = await ProductAPI.listProduct(param);
                if (res.Status) {
                    let item = res.Data.data.find(x => x.barcode === barcode);
                    if (item) {
                        let newItem = new ProductExportExtends()
                        newItem = item;
                        if (item.counting_units.length > 0)
                            newItem.counting_unit_id = item.counting_units[0].id;
                        data.products = [...data.products, item]
                    }
                    else {
                        uc.status = false;
                        uc.message = "product_not_found"
                    }
                } else {
                    uc.status = false;
                    uc.message = "product_not_found"
                }
            }
        }
        return uc;
    }

    const getDetailExport = async (id) => {
        let res = await WarehouseAPI.getDetailInventoryExportLists(id);
        if (res.Status) {
            return res.Data.data;
        }
        return undefined;
    }

    const uploadDocuments = async (): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }

        if (dataDetail) {
            var formdata = new FormData();

            data.file_documents?.map(x => {
                let item = new File([x], x?.name!, {
                    type: x!.type,
                });
                formdata.append("files[]", item);
                formdata.append("type", "1");
            })

            let resApi = await WarehouseAPI.uploadDocumentsExport(dataDetail.id, formdata);
            if (resApi.Status) {
                let detail = await getDetailExport(dataDetail.id);
                if (detail) {
                    data.documents = detail.documents;
                }
                data.file_documents = [];
                res.status = true;
                res.message = "upload_document_success";
                return res;
            }
            res.message = "upload_document_failed";
            return res;
        }
        return res;
    }

    const editNameDocument = async (): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }
        let param = {
            filename: data!.edit_document?.filename
        }
        if (dataDetail) {
            let resApi = await WarehouseAPI.updateNameDocumentsExport(dataDetail.id, data!.edit_document!.id, param);
            if (resApi.Status) {
                initData()
                res.status = true;
                res.message = "edit_document_success";
                return res;
            }
            res.message = "edit_document_failed";
            return res;
        }
        return res;
    }

    const deleteFileDocument = async (): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }
        let param;
        data?.documents_selected?.map(x => {
            if (!param) {
                return param = x.id;
            } else {
                return param = `${param}, ${x.id}`;
            }
        })

        if (dataDetail) {
            let resApi = await WarehouseAPI.deleteFileDocumentsExport(dataDetail.id, param);
            if (resApi.Status) {
                initData()
                res.status = true;
                res.message = "remove_document_success";
                return res;
            }
            res.message = "remove_document_failed";
            return res;
        }
        return res;
    }

    return {
        data: data,
        deleteReference: deleteReference,
        initData: initData,
        setDataDetail: setDataDetail,
        onCreateNewExportDraft: onCreateNewExportDraft,
        onSubmitDraft: onSubmitDraft,
        clearData: clearData,
        onSubmitStep: onSubmitStep,
        addScan,
        rejectBill,
        uploadDocuments: uploadDocuments,
        editNameDocument: editNameDocument,
        deleteFileDocument: deleteFileDocument,
    }
}






