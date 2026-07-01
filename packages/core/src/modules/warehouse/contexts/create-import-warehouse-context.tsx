import { runInAction } from "mobx";
import { observer } from "mobx-react";
import moment from "moment";
import React, { useContext, useEffect, useState } from "react";
import { CreateImprotWarehouseModel, IMPORT_TYPE, PrintImportWarehouseSetting, WarehouseAPI } from "../../../based/servers";
import { INVENTORY_IMPORT_STATUS, ImportWarehouseModel, REFERENCE_RETURN_TYPE, RETURN_OBJ_TYPE, ResponseUseCase, TRANSFER_TYPE, WAREHOUSE_PACKING_TYPE } from "../../../models";
import { useCoreStores } from "../../../stores";
import { useCreateImportHooks } from "../hooks/use-create-import-hook";
import { useManagementImportWarehousesContext } from "./management-import-state-context";

export type CreateImportWarehouseContextType = {
    data: CreateImprotWarehouseModel;
    setData: (value: CreateImprotWarehouseModel) => void;
    onCreateNewImport: () => void;
    dataDetail?: ImportWarehouseModel;
    onSubmitStep: () => Promise<ResponseUseCase<any>>;
    onSubmitDraft: () => Promise<ResponseUseCase<any>>;
    uploadDocuments: () => Promise<ResponseUseCase<any>>;
    editNameDocument: () => Promise<ResponseUseCase<any>>;
    deleteFileDocument: () => Promise<ResponseUseCase<any>>;
    openDetailImport: (value: any) => void;
    clearData: () => void;
    rejectBill: () => Promise<ResponseUseCase<any>>;
}
export const CreateImportWarehousesContext = React.createContext<CreateImportWarehouseContextType>({
    data: new CreateImprotWarehouseModel(),
    setData: (value: CreateImprotWarehouseModel) => { throw "" },
    onCreateNewImport: () => { },
    onSubmitStep: () => new Promise(() => { }),
    onSubmitDraft: () => new Promise(() => { }),
    uploadDocuments: () => new Promise(() => { }),
    editNameDocument: () => new Promise(() => { }),
    deleteFileDocument: () => new Promise(() => { }),
    openDetailImport: (value: any) => { throw "" },
    clearData: () => { throw "" },
    rejectBill: () => new Promise(() => { })
});
export function useCreateImportWarehousesContext(): CreateImportWarehouseContextType {
    return useContext(CreateImportWarehousesContext)
}

interface IProps {
    children: React.ReactNode;
}

export const CreateImportWarehouseProvider = observer(({ children }: IProps) => {
    const zoomUsValue = useProviderCreateImportWarehouseContext()

    return <CreateImportWarehousesContext.Provider value={zoomUsValue}>{children}</CreateImportWarehousesContext.Provider>
})

const useProviderCreateImportWarehouseContext = (): CreateImportWarehouseContextType => {
    const { filter, itemUpdate, setItemUpdate, setCreateOrUpdate, isCreateOrUpdate } = useManagementImportWarehousesContext()
    const [data, setData] = useState<CreateImprotWarehouseModel>(new CreateImprotWarehouseModel())
    const { sessionStore } = useCoreStores()
    const [dataSetting, setDataSetting] = useState<PrintImportWarehouseSetting>(new PrintImportWarehouseSetting())

    const { initData, setDataDetail, dataDetail } = useCreateImportHooks(data)

    const rejectBill = async (): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }
        let resApi = await WarehouseAPI.rejectImport(data.id, { status: INVENTORY_IMPORT_STATUS.STATUS_CANCELED });
        if (resApi.Status) {
            res.status = true;
        }
        return res;
    }

    const openDetailImport = (item) => {
        runInAction(() => {
            data.id = item.id;
            initData();
        })
    }

    useEffect(() => {
        if (isCreateOrUpdate) {
            if (itemUpdate) {
                console.log(itemUpdate)
                openDetailImport(itemUpdate);
            } else {
                onCreateNewImport()
            }
        } else {
            setDataDetail(undefined);
            setItemUpdate(undefined);
        }
    }, [isCreateOrUpdate, itemUpdate])

    const clearData = () => {
        setDataDetail(undefined);
        setCreateOrUpdate(undefined);
        setData(new CreateImprotWarehouseModel());
    }

    const getDetailImport = async (id) => {
        let res = await WarehouseAPI.getDetailInventoryImportLists(id);
        if (res.Status) {
            return res.Data.data;
        }
        return undefined;
    }

    const onCreateNewImport = async () => {
        let param = {
            status: INVENTORY_IMPORT_STATUS.STATUS_DRAFT,
            warehouse: {
                id: sessionStore.warehouse_working.id,
                name: sessionStore.warehouse_working.name,
            }
        }
        let resApi = await WarehouseAPI.postinventoryImportLists(param);
        if (resApi.Status) {
            data!.id = resApi.Data.data.id;
            initData(resApi.Data.data)
        }
    }

    const onSaveDataStep1 = async (isDraft: boolean): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }

        if (data?.id) {
            try {
                let param: any = {
                    storekeeper: {
                        id: data?.storekeeper?.id,
                        fullname: data!.storekeeper!.fullname,
                    },
                    deliver_man: {
                        id: data?.deliver_man?.id,
                        fullname: data?.deliver_man?.fullname,
                    },
                    warehouse: {
                        id: data.warehouse.id,
                        name: data.warehouse.name
                    },
                    reason_type: data.type,
                    import_at: moment(data.imported_at).format('YYYY-MM-DD'),
                    reference_type: data!.reference_type,
                    transfer_type: data?.transfer_type,
                    returning_obj_type: data?.return_object_type,
                    returning_reference_type: data?.reference_return_type,
                    status: isDraft ? INVENTORY_IMPORT_STATUS.STATUS_NEW : INVENTORY_IMPORT_STATUS.STATUS_IN_PROGRESS,
                    products: [],
                }

                if (data.return_object_type === RETURN_OBJ_TYPE.RETURN_OBJ_TYPE_SHIPPING_VENDOR) {
                    param.return_by_user_id = undefined
                    param.return_by_user_info = undefined
                    param.return_by_customer_id = undefined
                    param.return_by_customer_info = undefined
                    param.return_by_shipping_vendor_id = data.return_by_shipping_vendor_info?.id;
                    param.return_by_shipping_vendor_info = {
                        "id": data.return_by_shipping_vendor_info?.id,
                        "code": data.return_by_shipping_vendor_info?.code,
                        "name": data.return_by_shipping_vendor_info?.name,
                        "owner_name": data.return_by_shipping_vendor_info?.owner_name,
                        "business_code": data.return_by_shipping_vendor_info?.business_code,
                        "contact_name": data.return_by_shipping_vendor_info?.contact_name,
                        "email": data.return_by_shipping_vendor_info?.email,
                        "phone_number": data.return_by_shipping_vendor_info?.phone_number,
                        "is_active": data.return_by_shipping_vendor_info?.is_active,
                        "is_integrated": data.return_by_shipping_vendor_info?.is_integrated,
                        "address": data.return_by_shipping_vendor_info?.address,
                        "image_ids": data.return_by_shipping_vendor_info?.image_ids,
                        "created_at": data.return_by_shipping_vendor_info?.created_at,
                    }
                }
                if (data.return_object_type === RETURN_OBJ_TYPE.RETURN_OBJ_TYPE_EMPLOYEE) {
                    param.return_by_user_id = undefined
                    param.return_by_user_info = undefined
                    param.return_by_customer_id = undefined
                    param.return_by_customer_info = undefined
                    param.return_by_user_id = data.return_by_user_info?.id;
                    param.return_by_user_info = {
                        "id": data.return_by_user_info?.id,
                        "fullname": data.return_by_user_info?.fullname,
                        "phone_number": data.return_by_user_info?.phone_number,
                        "warehouse": {
                            id: data.warehouse.id,
                            name: data.warehouse.name
                        }
                    };

                }
                if (data.return_object_type === RETURN_OBJ_TYPE.RETURN_OBJ_TYPE_CUSTOMER) {
                    param.return_by_user_id = undefined
                    param.return_by_user_info = undefined
                    param.return_by_shipping_vendor_id = undefined
                    param.return_by_shipping_vendor_info = undefined
                    param.return_by_customer_id = data.return_by_customer_info?.id;
                    param.return_by_customer_info = {
                        "id": data.return_by_customer_info?.id,
                        "name": data.return_by_customer_info?.fullname,
                        "phone_number": data.return_by_customer_info?.phone_number,
                        "address": data.return_by_customer_info?.address,
                    }
                }


                if (data.type === IMPORT_TYPE.IMPORT_PERIODICAL) {
                    let products: any = [];
                    data.purchase_order_lists.forEach(item => {
                        item.products?.forEach((p) => {
                            let obj = {
                                "id": p.id_update,
                                "purchase_order_list_id": item.id,
                                "purchase_order_list_product_id": item.type_temp == "other" ? undefined : p.id,
                                "sku": p.sku,
                                "product_id": p.id,
                                "note": item.type_temp == "other" ? "other" : undefined,
                                "name": p.name,
                                "barcode": p.barcode,
                                "image_ids": p.image_ids,
                                "counting_units": p.counting_units,
                                "factory_id": undefined,
                                "factory_nam": undefined,
                                "vendor_id": undefined,
                                "vendor_info": undefined,
                                "expected_qty": p?.expected_quantity?.map(el => {
                                    return {
                                        qty: el.quantity,
                                        counting_unit_id: el.unit?.id,
                                        counting_unit_name: el.unit?.name,
                                        price: el.price,
                                        value_total: el.totalAmount
                                    }
                                }),
                                "real_qty_imported": null,
                                "taxes": p?.taxes?.map(el => {
                                    return {
                                        id: el.id,
                                        name: el.name,
                                        rate: el.rate,
                                        amount: p.totalTaxExpected
                                    }
                                })
                            }
                            products.push(obj);
                        })
                    })

                    param.vendor_id = data?.vendor?.id;
                    param.delivery_receive_location_type = data?.delivery_receive_location_type;
                    param.delivery_receive_location = data?.delivery_receive_location;
                    param.ref_purchase_order_lists = data?.purchase_order_lists?.filter(x => x.id != null)?.map(el => el.id);
                    param.linked_purchase_order_lists = data.purchase_order_lists?.filter(x => x.id != null)?.map(el => {
                        return {
                            "id": el.id,
                            "code": el.code,
                            "created_at": el.created_at
                        }
                    })
                    param.grand_total = data.totalProductPayment
                    param.tax_amount = data.totalProductTax;
                    param.discount_amount = undefined;
                    param.value_total = data.totalProductAmount;
                    param.vendor_info = {
                        "id": data.vendor?.id,
                        "name": data.vendor?.name,
                        "address": data.vendor?.address,
                        "contact_name": data.vendor?.contact_name,
                        "phone_number": data.vendor?.phone_number,
                        "email": data.vendor?.email,
                        "image_ids": undefined,
                        "description": data.vendor?.description,
                    }
                    param.export_list_ids = undefined;
                    param.export_list_info = undefined;
                    param.packing_list_ids = undefined;
                    param.packing_list_info = undefined;
                    param.returning_order_ids = undefined;
                    param.returning_order_info = undefined;
                    param.returning_transport_codes = undefined;
                    param.returning_transport_codes_info = undefined;
                    param.returning_package_ids = undefined;
                    param.returning_package_info = undefined;
                    param.products = products;
                }

                if (data.type === IMPORT_TYPE.TRANSITION && data.transfer_type === TRANSFER_TYPE.PRODUCT) {
                    let products: any = [];
                    data.export_list?.forEach(item => {
                        item.products?.forEach((p) => {
                            let obj = {
                                "id": p.id_update,
                                "product_id": p.product_id,
                                "name": p.name,
                                "sku": p.sku,
                                "barcode": p.barcode,
                                "image_ids": p.image_ids,
                                "note": item.type_temp == "other" ? "other" : undefined,
                                "export_list_id": item.id,
                                "counting_units": p.counting_units,
                                "expected_qty": p?.expected_quantity?.map(el => {
                                    return {
                                        qty: el.quantity,
                                        counting_unit_id: el.unit?.id,
                                        counting_unit_name: el.unit?.name,
                                    }
                                }),
                            }
                            products.push(obj);
                        })
                    })

                    param.export_list_ids = data?.export_list?.filter(el => el.id != null).map(el => el.id);
                    param.export_list_info = data?.export_list?.filter(el => el.id != null).map(el => {
                        return {
                            "id": el.id,
                            "code": el.code,
                            "created_at": el.created_at
                        }
                    });
                    param.vendor_id = undefined;
                    param.delivery_receive_location_type = undefined;
                    param.delivery_receive_location = undefined;
                    param.ref_purchase_order_lists = undefined;
                    param.linked_purchase_order_lists = undefined;
                    param.grand_total = undefined;
                    param.tax_amount = undefined;
                    param.discount_amount = undefined;
                    param.value_total = undefined;
                    param.vendor_info = undefined;
                    param.packing_list_ids = undefined;
                    param.packing_list_info = undefined;
                    param.returning_order_ids = undefined;
                    param.returning_order_info = undefined;
                    param.returning_transport_codes = undefined;
                    param.returning_transport_codes_info = undefined;
                    param.returning_package_ids = undefined;
                    param.returning_package_info = undefined;

                    param.products = products;
                }

                if (data.type === IMPORT_TYPE.TRANSITION && data.transfer_type === TRANSFER_TYPE.PACKAGE) {
                    let packages: any = [];
                    data.export_list?.forEach(item => {
                        item.packages?.forEach((p) => {
                            let obj = {
                                "id": p.id_update,
                                "export_list_id": item.id,
                                "package_id": p.id,
                                "code": p.code,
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
                                },
                                "note": item.type_temp == "other" ? "other" : undefined,
                            }
                            packages.push(obj);
                        })
                    })
                    param.products = packages;

                    param.export_list_ids = data?.export_list?.filter(el => el.id != null).map(el => el.id);
                    param.export_list_info = data?.export_list?.filter(el => el.id != null).map(el => {
                        return {
                            "id": el.id,
                            "code": el.code,
                            "created_at": el.created_at
                        }
                    });
                    param.vendor_id = undefined;
                    param.delivery_receive_location_type = undefined;
                    param.delivery_receive_location = undefined;
                    param.ref_purchase_order_lists = undefined;
                    param.linked_purchase_order_lists = undefined;
                    param.grand_total = undefined;
                    param.tax_amount = undefined;
                    param.discount_amount = undefined;
                    param.value_total = undefined;
                    param.vendor_info = undefined;
                    param.packing_list_ids = undefined;
                    param.packing_list_info = undefined;
                    param.returning_order_ids = undefined;
                    param.returning_order_info = undefined;
                    param.returning_transport_codes = undefined;
                    param.returning_transport_codes_info = undefined;
                    param.returning_package_ids = undefined;
                    param.returning_package_info = undefined;
                }

                if (data.type === IMPORT_TYPE.IMPORT_PACK && data.packing_reason_type === WAREHOUSE_PACKING_TYPE.ORDER) {
                    let packages: any = [];
                    data.packing_bill_list?.forEach(item => {
                        item.packages?.forEach((p) => {
                            let obj = {
                                "id": p.id_update,
                                "package_id": p.id,
                                "code": p.code,
                                "packing_list_id": item.id,
                                "order_id": p.order_id,
                                "order_info": {
                                    "id": p.order_info?.id,
                                    "code": p.order_info?.id,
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
                                },
                                "note": item.type_temp == "other" ? "other" : undefined,
                            }
                            packages.push(obj);
                        })
                    })
                    param.products = packages;
                    param.packing_list_ids = data?.packing_bill_list?.filter(el => el.id != null).map(el => el.id);
                    param.packing_list_info = data?.packing_bill_list?.filter(el => el.id != null).map(el => {
                        return {
                            "id": el.id,
                            "code": el.code,
                            "created_at": el.created_at,
                            "reason_type": el.reason_type,
                        }
                    });
                    param.vendor_id = undefined;
                    param.delivery_receive_location_type = undefined;
                    param.delivery_receive_location = undefined;
                    param.ref_purchase_order_lists = undefined;
                    param.linked_purchase_order_lists = undefined;
                    param.grand_total = undefined;
                    param.tax_amount = undefined;
                    param.discount_amount = undefined;
                    param.value_total = undefined;
                    param.vendor_info = undefined;
                    param.export_list_ids = undefined;
                    param.export_list_info = undefined;
                    param.returning_order_ids = undefined;
                    param.returning_order_info = undefined;
                    param.returning_transport_codes = undefined;
                    param.returning_transport_codes_info = undefined;
                    param.returning_package_ids = undefined;
                    param.returning_package_info = undefined;
                }

                if (data.type === IMPORT_TYPE.IMPORT_PACK && (data.packing_reason_type === WAREHOUSE_PACKING_TYPE.COMBO || data.packing_reason_type === WAREHOUSE_PACKING_TYPE.NEW_PRODUCT)) {
                    let products: any = [];
                    data.packing_bill_list?.forEach(item => {
                        item.products?.forEach((p) => {
                            let obj = {
                                "id": p.id_update,
                                "product_id": p.product_id,
                                "name": p.name,
                                "sku": p.sku,
                                "barcode": p.barcode,
                                "image_ids": p.image_ids,
                                "note": item.type_temp == "other" ? "other" : undefined,
                                "packing_list_id": item.id,
                                "counting_units": p.counting_units,
                                "expected_qty": p?.expected_quantity?.map(el => {
                                    return {
                                        qty: el.quantity,
                                        counting_unit_id: el.unit?.id,
                                        counting_unit_name: el.unit?.name,
                                    }
                                }),
                            }
                            products.push(obj);
                        })
                    })
                    param.products = products;

                    param.packing_list_ids = data?.packing_bill_list?.filter(el => el.id != null).map(el => el.id);
                    param.packing_list_info = data?.packing_bill_list?.filter(el => el.id != null).map(el => {
                        return {
                            "id": el.id,
                            "code": el.code,
                            "reason_type": el.reason_type,
                            "created_at": el.created_at
                        }
                    });
                    param.vendor_id = undefined;
                    param.delivery_receive_location_type = undefined;
                    param.delivery_receive_location = undefined;
                    param.ref_purchase_order_lists = undefined;
                    param.linked_purchase_order_lists = undefined;
                    param.grand_total = undefined;
                    param.tax_amount = undefined;
                    param.discount_amount = undefined;
                    param.value_total = undefined;
                    param.vendor_info = undefined;
                    param.export_list_ids = undefined;
                    param.export_list_info = undefined;
                    param.returning_order_ids = undefined;
                    param.returning_order_info = undefined;
                    param.returning_transport_codes = undefined;
                    param.returning_transport_codes_info = undefined;
                    param.returning_package_ids = undefined;
                    param.returning_package_info = undefined;
                }

                if (data.type === IMPORT_TYPE.IMPORT_ROLLBACK && data.reference_return_type === REFERENCE_RETURN_TYPE.REFERENCE_TYPE_ORDER) {
                    let products: any = [];
                    data.order_list?.forEach(item => {
                        item.products?.forEach((p) => {
                            let obj = {
                                "id": p.id_update,
                                "package_id": undefined,
                                "package_info": undefined,
                                "transport_code": undefined,
                                "order_id": item.id,
                                "order_info": {
                                    "id": item.id,
                                    "code": item.code
                                },
                                "product_id": p.id,
                                "name": p.name,
                                "sku": p.sku,
                                "barcode": p.barcode,
                                "image_ids": p.image_ids,
                                "counting_units": p.counting_units,

                                "expected_qty": p.expected_quantity.map(el => {
                                    return {
                                        "qty": el.quantity,
                                        "counting_unit_id": el.unit?.id,
                                        "counting_unit_name": el.unit?.name
                                    }
                                }),
                                "quality": undefined,
                                "note": undefined
                            }
                            products.push(obj);
                        })
                    })
                    param.products = products;
                    param.returning_order_ids = data.order_list?.map(x => x.id);
                    param.returning_order_info = data.order_list?.map(x => {
                        return {
                            "id": x.id,
                            "code": x.code,
                            "created_at": x.created_at,
                            "shipping_address": x.shipping_address,
                            "buyer_name": x.buyer_name,
                            "buyer_address": x.buyer_address,
                            "products": x.rollback_item_refund?.products
                        }
                    });
                    param.vendor_id = undefined;
                    param.delivery_receive_location_type = undefined;
                    param.delivery_receive_location = undefined;
                    param.ref_purchase_order_lists = undefined;
                    param.linked_purchase_order_lists = undefined;
                    param.grand_total = undefined;
                    param.tax_amount = undefined;
                    param.discount_amount = undefined;
                    param.value_total = undefined;
                    param.vendor_info = undefined;
                    param.export_list_ids = undefined;
                    param.export_list_info = undefined;
                    param.packing_list_ids = undefined;
                    param.packing_list_info = undefined;
                    param.returning_transport_codes = undefined;
                    param.returning_transport_codes_info = undefined;
                    param.returning_package_ids = undefined;
                    param.returning_package_info = undefined;
                }

                if (data.type === IMPORT_TYPE.IMPORT_ROLLBACK && data.reference_return_type === REFERENCE_RETURN_TYPE.REFERENCE_TYPE_EXPORT_BILL && data.transfer_type === TRANSFER_TYPE.PRODUCT) {
                    let products: any = [];
                    data.rollback_ref_export_list?.forEach(item => {
                        item.products?.forEach((p) => {
                            let obj = {
                                "id": p.id_update,
                                "export_list_id": item.id,
                                "transport_code": undefined,
                                "product_id": p.id,
                                "name": p.name,
                                "sku": p.sku,
                                "barcode": p.barcode,
                                "image_ids": p.image_ids,
                                "counting_units": p.counting_units,

                                "expected_qty": p.expected_quantity.map(el => {
                                    return {
                                        "qty": el.quantity,
                                        "counting_unit_id": el.unit?.id,
                                        "counting_unit_name": el.unit?.name
                                    }
                                }),
                                "quality": undefined,
                                "note": undefined
                            }
                            products.push(obj);
                        })
                    })
                    param.products = products;
                    param.export_list_ids = data?.rollback_ref_export_list?.filter(el => el.id != null).map(el => el.id);
                    param.export_list_info = data.rollback_ref_export_list?.map(x => {
                        return {
                            "id": x.id,
                            "code": x.code,
                            "created_at": x.created_at,
                            "products": x.rollback_item_refund?.products
                        }
                    });
                    param.vendor_id = undefined;
                    param.delivery_receive_location_type = undefined;
                    param.delivery_receive_location = undefined;
                    param.ref_purchase_order_lists = undefined;
                    param.linked_purchase_order_lists = undefined;
                    param.grand_total = undefined;
                    param.tax_amount = undefined;
                    param.discount_amount = undefined;
                    param.value_total = undefined;
                    param.vendor_info = undefined;
                    param.packing_list_ids = undefined;
                    param.packing_list_info = undefined;
                    param.returning_order_ids = undefined;
                    param.returning_order_info = undefined;
                    param.returning_transport_codes = undefined;
                    param.returning_transport_codes_info = undefined;
                    param.returning_package_ids = undefined;
                    param.returning_package_info = undefined;
                }

                if (data.type === IMPORT_TYPE.IMPORT_ROLLBACK && data.reference_return_type === REFERENCE_RETURN_TYPE.REFERENCE_TYPE_EXPORT_BILL && data.transfer_type === TRANSFER_TYPE.PACKAGE) {
                    let packages: any = [];
                    data.rollback_ref_export_list?.forEach(item => {
                        item.packages?.forEach((p) => {
                            let obj = {
                                "id": p.id_update,
                                "export_list_id": item.id,
                                "package_id": p.id,
                                "code": p.code,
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
                                },
                                "note": item.type_temp == "other" ? "other" : undefined,
                            }
                            packages.push(obj);
                        })
                    })
                    param.products = packages;
                    param.export_list_ids = data.rollback_ref_export_list?.map(x => x.id);
                    param.export_list_info = data.rollback_ref_export_list?.map(x => {
                        return {
                            "id": x.id,
                            "code": x.code,
                            "created_at": x.created_at,
                            "packages": x.rollback_item_refund?.packages
                        }
                    });
                    param.vendor_id = undefined;
                    param.delivery_receive_location_type = undefined;
                    param.delivery_receive_location = undefined;
                    param.ref_purchase_order_lists = undefined;
                    param.linked_purchase_order_lists = undefined;
                    param.grand_total = undefined;
                    param.tax_amount = undefined;
                    param.discount_amount = undefined;
                    param.value_total = undefined;
                    param.vendor_info = undefined;
                    param.packing_list_ids = undefined;
                    param.packing_list_info = undefined;
                    param.returning_order_ids = undefined;
                    param.returning_order_info = undefined;
                    param.returning_transport_codes = undefined;
                    param.returning_transport_codes_info = undefined;
                    param.returning_package_ids = undefined;
                    param.returning_package_info = undefined;
                }

                if (data.type === IMPORT_TYPE.IMPORT_ROLLBACK && data.reference_return_type === REFERENCE_RETURN_TYPE.REFERENCE_TYPE_PACKAGE) {
                    let products: any = [];
                    data.package_list?.forEach(item => {
                        item.products?.forEach((p) => {
                            let obj = {
                                "id": p.id_update,
                                "package_id": item.package_id,
                                "transport_code": p.transport_code,
                                "product_id": p.id,
                                "name": p.name,
                                "sku": p.sku,
                                "barcode": p.barcode,
                                "image_ids": p.image_ids,
                                "counting_units": p.counting_units,
                                "expected_qty": p.expected_quantity.map(el => {
                                    return {
                                        "qty": el.quantity,
                                        "counting_unit_id": el.unit?.id,
                                        "counting_unit_name": el.unit?.name
                                    }
                                }),
                                "quality": undefined,
                                "note": undefined
                            }
                            products.push(obj);
                        })
                    })
                    param.products = products;
                    param.returning_package_ids = data.package_list?.map(x => x.package_id);
                    param.returning_package_info = data.package_list?.map(x => {
                        return {
                            "id": x.package_id,
                            "code": x.package_code,
                            "created_at": x.created_at,
                            "order_id": x.order_info?.id,
                            "shipping_address": x.shipping_address,
                            "order_info": {
                                "id": x.order_info?.id,
                                "code": x.order_info?.code,
                                "created_at": x.order_info?.created_at,
                            },
                            "transport_code": x.transport_code,
                            "products": x.rollback_item_refund?.products,
                        }
                    });
                    param.vendor_id = undefined;
                    param.delivery_receive_location_type = undefined;
                    param.delivery_receive_location = undefined;
                    param.ref_purchase_order_lists = undefined;
                    param.linked_purchase_order_lists = undefined;
                    param.grand_total = undefined;
                    param.tax_amount = undefined;
                    param.discount_amount = undefined;
                    param.value_total = undefined;
                    param.vendor_info = undefined;
                    param.export_list_ids = undefined;
                    param.export_list_info = undefined;
                    param.packing_list_ids = undefined;
                    param.packing_list_info = undefined;
                    param.returning_order_ids = undefined;
                    param.returning_order_info = undefined;
                    param.returning_transport_codes = undefined;
                    param.returning_transport_codes_info = undefined;
                }

                if (data.type === IMPORT_TYPE.IMPORT_ROLLBACK && data.reference_return_type === REFERENCE_RETURN_TYPE.REFERENCE_TYPE_TRANSPORT_CODE) {
                    let products: any = [];
                    data.tramsport_code_list?.forEach(item => {
                        item.products?.forEach((p) => {
                            let obj = {
                                "id": p.id_update,
                                "package_id": item.package_id,
                                "transport_code": item.transport_code,
                                "product_id": p.id,
                                "name": p.name,
                                "sku": p.sku,
                                "barcode": p.barcode,
                                "image_ids": p.image_ids,
                                "counting_units": p.counting_units,
                                "expected_qty": p.expected_quantity.map(el => {
                                    return {
                                        "qty": el.quantity,
                                        "counting_unit_id": el.unit?.id,
                                        "counting_unit_name": el.unit?.name
                                    }
                                }),
                                "quality": undefined,
                                "note": undefined
                            }
                            products.push(obj);
                        })
                    })
                    param.products = products;
                    param.returning_transport_codes = data.tramsport_code_list?.map(x => x.transport_id);
                    param.returning_transport_codes_info = data.tramsport_code_list?.map(x => {
                        return {
                            "id": x.transport_id,
                            "code": x.package_code,
                            "package_id": x.package_id,
                            "created_at": x.created_at,
                            "order_id": x.order_info?.id,
                            "shipping_address": x.shipping_address,
                            "order_info": {
                                "id": x.order_info?.id,
                                "code": x.order_info?.code,
                                "created_at": x.order_info?.created_at,
                            },
                            "transport_code": x.transport_code,
                            "products": x.rollback_item_refund?.products,
                        }
                    });
                    param.vendor_id = undefined;
                    param.delivery_receive_location_type = undefined;
                    param.delivery_receive_location = undefined;
                    param.ref_purchase_order_lists = undefined;
                    param.linked_purchase_order_lists = undefined;
                    param.grand_total = undefined;
                    param.tax_amount = undefined;
                    param.discount_amount = undefined;
                    param.value_total = undefined;
                    param.vendor_info = undefined;
                    param.export_list_ids = undefined;
                    param.export_list_info = undefined;
                    param.packing_list_ids = undefined;
                    param.packing_list_info = undefined;
                    param.returning_order_ids = undefined;
                    param.returning_order_info = undefined;
                    param.returning_package_info = undefined;
                    param.returning_package_ids = undefined;
                }


                let resApi = await WarehouseAPI.updateDetailInventoryImportLists(data!.id, param);
                if (resApi.Status) {
                    initData();
                    res.status = true;
                    res.message = resApi.Message;
                    return res
                }
                res.message = resApi.Message;
                return res;

            } catch (error) {
                console.log(error)
            }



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
            try {
                let param = {
                    ...dataDetail,
                    status: isDraft ? INVENTORY_IMPORT_STATUS.STATUS_IN_PROGRESS : INVENTORY_IMPORT_STATUS.STATUS_FINISHED,
                    products: [],
                }


                if (data.type === IMPORT_TYPE.IMPORT_PERIODICAL) {
                    let products: any = [];
                    data.purchase_order_lists.forEach(item => {
                        item.products?.forEach((p) => {
                            let obj = {
                                "id": p.id_update,
                                "quality": p.quality,
                                "purchase_order_list_id": item.id,
                                "purchase_order_list_product_id": item.type_temp == "other" ? undefined : p.id,
                                "product_id": p.id,
                                "note": item.type_temp == "other" ? "other" : undefined,
                                "name": p.name,
                                "sku": p.sku,
                                "barcode": p.barcode,
                                "image_ids": p.image_ids,
                                "counting_units": p.counting_units,
                                "factory_id": undefined,
                                "factory_nam": undefined,
                                "vendor_id": undefined,
                                "vendor_info": undefined,
                                "expected_qty": p?.expected_quantity?.map(el => {
                                    return {
                                        qty: el.quantity,
                                        counting_unit_id: el.unit?.id,
                                        counting_unit_name: el.unit?.name,
                                        price: el.price,
                                        value_total: el.totalAmount
                                    }
                                }),
                                "real_qty_imported": p?.real_quanity?.map(el => {
                                    return {
                                        qty: el.quantity,
                                        counting_unit_id: el.unit?.id,
                                        counting_unit_name: el.unit?.name,
                                        price: el.price,
                                        value_total: el.totalAmount
                                    }
                                }),
                                "taxes": p?.taxes?.map(el => {
                                    return {
                                        id: el.id,
                                        name: el.name,
                                        rate: el.rate,
                                        amount: p.totalTaxExpected
                                    }
                                })
                            }
                            products.push(obj);
                        })
                    })
                    param.products = products;


                }

                if (data.type === IMPORT_TYPE.TRANSITION && data.transfer_type == TRANSFER_TYPE.PRODUCT) {
                    let products: any = [];
                    data.export_list?.forEach(item => {
                        item.products?.forEach((p) => {
                            let obj = {
                                "id": p.id_update,
                                "product_id": p.product_id,
                                "name": p.name,
                                "sku": p.sku,
                                "barcode": p.barcode,
                                "image_ids": p.image_ids,
                                "note": item.type_temp == "other" ? "other" : undefined,
                                "export_list_id": item.id,
                                "counting_units": p.counting_units,
                                "expected_qty": p?.expected_quantity?.map(el => {
                                    return {
                                        qty: el.quantity,
                                        counting_unit_id: el.unit?.id,
                                        counting_unit_name: el.unit?.name,
                                    }
                                }),
                                "real_qty_imported": p?.real_quanity?.map(el => {
                                    return {
                                        qty: el.quantity,
                                        counting_unit_id: el.unit?.id,
                                        counting_unit_name: el.unit?.name,
                                        // price: undefined
                                    }
                                }),
                                "quality": p.quality
                            }
                            products.push(obj);
                        })
                    })
                    param.products = products;
                }

                if (data.type === IMPORT_TYPE.TRANSITION && data.transfer_type == TRANSFER_TYPE.PACKAGE) {
                    let packages: any = [];
                    data.export_list?.forEach(item => {
                        item.packages?.forEach((p) => {
                            let obj = {
                                "id": p.id_update,
                                "export_list_id": item.id,
                                "package_id": p.id,
                                "code": p.code,
                                "order_id": p.order_id,
                                "order_info": {
                                    "id": p.order_info?.id,
                                    "code": p.order_info?.id,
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
                                },
                                "note": item.type_temp == "other" ? "other" : undefined,
                                "quality": p.quality
                            }
                            packages.push(obj);
                        })
                    })
                    param.products = packages;
                }

                if (data.type === IMPORT_TYPE.IMPORT_PACK && data.packing_reason_type === WAREHOUSE_PACKING_TYPE.ORDER) {
                    let products: any = [];
                    data.packing_bill_list?.forEach(item => {
                        item.packages?.forEach((p) => {
                            let obj = {
                                "id": p.id_update,
                                "package_id": p.id,
                                "code": p.code,
                                "packing_list_id": item.id,
                                "order_id": p.order_id,
                                "order_info": {
                                    "id": p.order_info?.id,
                                    "code": p.order_info?.id,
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
                                },
                                "note": item.type_temp == "other" ? "other" : undefined,
                                "quality": p.quality,
                            }
                            products.push(obj);
                        })
                    })
                    param.products = products;
                }

                if (data.type === IMPORT_TYPE.IMPORT_PACK && (data.packing_reason_type === WAREHOUSE_PACKING_TYPE.COMBO || data.packing_reason_type === WAREHOUSE_PACKING_TYPE.NEW_PRODUCT)) {
                    let products: any = [];
                    data.packing_bill_list?.forEach(item => {
                        item.products?.forEach((p) => {
                            let obj = {
                                "id": p.id_update,
                                "product_id": p.product_id,
                                "name": p.name,
                                "sku": p.sku,
                                "barcode": p.barcode,
                                "image_ids": p.image_ids,
                                "packing_list_id": item.id,
                                "counting_units": p.counting_units,
                                "expected_qty": p?.expected_quantity?.map(el => {
                                    return {
                                        qty: el.quantity,
                                        counting_unit_id: el.unit?.id,
                                        counting_unit_name: el.unit?.name,
                                    }
                                }),
                                "real_qty_imported": p?.real_quanity?.map(el => {
                                    return {
                                        qty: el.quantity,
                                        counting_unit_id: el.unit?.id,
                                        counting_unit_name: el.unit?.name,
                                    }
                                }),
                                "quality": p.quality,
                                "note": undefined
                            }
                            products.push(obj);
                        })
                    })
                    param.products = products;
                }

                if (data.type === IMPORT_TYPE.IMPORT_ROLLBACK && data.reference_return_type === REFERENCE_RETURN_TYPE.REFERENCE_TYPE_ORDER) {
                    let products: any = [];
                    data.order_list?.forEach(item => {
                        item.products?.forEach((p) => {
                            let obj = {
                                "id": p.id_update,
                                "order_id": item.id,
                                "order_info": {
                                    "id": item.id,
                                    "code": item.code
                                },
                                "transport_code": undefined,
                                "product_id": p.id,
                                "name": p.name,
                                "sku": p.sku,
                                "barcode": p.barcode,
                                "image_ids": p.image_ids,
                                "counting_units": p.counting_units,

                                "expected_qty": p.expected_quantity.map(el => {
                                    return {
                                        "qty": el.quantity,
                                        "counting_unit_id": el.unit?.id,
                                        "counting_unit_name": el.unit?.name
                                    }
                                }),
                                "real_qty_imported": p.real_quanity.map(el => {
                                    return {
                                        "qty": el.quantity,
                                        "counting_unit_id": el.unit?.id,
                                        "counting_unit_name": el.unit?.name
                                    }
                                }),
                                "quality": p.quality,
                                "note": undefined
                            }
                            products.push(obj);
                        })
                    })
                    param.products = products;
                }

                if (data.type === IMPORT_TYPE.IMPORT_ROLLBACK && data.reference_return_type === REFERENCE_RETURN_TYPE.REFERENCE_TYPE_EXPORT_BILL && data.transfer_type == TRANSFER_TYPE.PRODUCT) {
                    let products: any = [];
                    data.rollback_ref_export_list?.forEach(item => {
                        item.products?.forEach((p) => {
                            let obj = {
                                "id": p.id_update,
                                "transport_code": undefined,
                                "product_id": p.id,
                                "name": p.name,
                                "sku": p.sku,
                                "barcode": p.barcode,
                                "image_ids": p.image_ids,
                                "note": undefined,
                                "counting_units": p.counting_units,

                                "expected_qty": p.expected_quantity.map(el => {
                                    return {
                                        "qty": el.quantity,
                                        "counting_unit_id": el.unit?.id,
                                        "counting_unit_name": el.unit?.name
                                    }
                                }),
                                "real_qty_imported": p.real_quanity.map(el => {
                                    return {
                                        "qty": el.quantity,
                                        "counting_unit_id": el.unit?.id,
                                        "counting_unit_name": el.unit?.name
                                    }
                                }),
                                "quality": p.quality,

                            }
                            products.push(obj);
                        })
                    })
                    param.products = products;
                }

                if (data.type === IMPORT_TYPE.IMPORT_ROLLBACK && data.reference_return_type === REFERENCE_RETURN_TYPE.REFERENCE_TYPE_EXPORT_BILL && data.transfer_type == TRANSFER_TYPE.PACKAGE) {
                    let packages: any = [];
                    data.rollback_ref_export_list?.forEach(item => {
                        item.packages?.forEach((p) => {
                            let obj = {
                                "id": p.id_update,
                                "export_list_id": item.id,
                                "package_id": p.id,
                                "code": p.code,
                                "order_id": p.order_id,
                                "order_info": {
                                    "id": p.order_info?.id,
                                    "code": p.order_info?.id,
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
                                },
                                "note": item.type_temp == "other" ? "other" : undefined,
                                "quality": p.quality
                            }
                            packages.push(obj);
                        })
                    })
                    param.products = packages;
                }

                if (data.type === IMPORT_TYPE.IMPORT_ROLLBACK && data.reference_return_type === REFERENCE_RETURN_TYPE.REFERENCE_TYPE_PACKAGE) {
                    let products: any = [];
                    data.package_list?.forEach(item => {
                        item.products?.forEach((p) => {
                            let obj = {
                                "id": p.id_update,
                                "package_id": item.package_id,
                                "transport_code": p.transport_code,
                                "product_id": p.id,
                                "name": p.name,
                                "sku": p.sku,
                                "barcode": p.barcode,
                                "image_ids": p.image_ids,
                                "counting_units": p.counting_units,

                                "expected_qty": p.expected_quantity.map(el => {
                                    return {
                                        "qty": el.quantity,
                                        "counting_unit_id": el.unit?.id,
                                        "counting_unit_name": el.unit?.name
                                    }
                                }),
                                "real_qty_imported": p.real_quanity.map(el => {
                                    return {
                                        "qty": el.quantity,
                                        "counting_unit_id": el.unit?.id,
                                        "counting_unit_name": el.unit?.name
                                    }
                                }),
                                "quality": p.quality,
                                "note": undefined
                            }
                            products.push(obj);
                        })
                    })
                    param.products = products;
                }

                if (data.type === IMPORT_TYPE.IMPORT_ROLLBACK && data.reference_return_type === REFERENCE_RETURN_TYPE.REFERENCE_TYPE_TRANSPORT_CODE) {
                    let products: any = [];
                    data.tramsport_code_list?.forEach(item => {
                        item.products?.forEach((p) => {
                            let obj = {
                                "id": p.id_update,
                                "package_id": item.package_id,
                                "transport_code": item.transport_code,
                                "product_id": p.id,
                                "name": p.name,
                                "sku": p.sku,
                                "barcode": p.barcode,
                                "image_ids": p.image_ids,
                                "counting_units": p.counting_units,

                                "expected_qty": p.expected_quantity.map(el => {
                                    return {
                                        "qty": el.quantity,
                                        "counting_unit_id": el.unit?.id,
                                        "counting_unit_name": el.unit?.name
                                    }
                                }),
                                "real_qty_imported": p.real_quanity.map(el => {
                                    return {
                                        "qty": el.quantity,
                                        "counting_unit_id": el.unit?.id,
                                        "counting_unit_name": el.unit?.name
                                    }
                                }),
                                "quality": p.quality,
                                "note": undefined
                            }
                            products.push(obj);
                        })
                    })
                    param.products = products;
                }

                let resApi = await WarehouseAPI.updateDetailInventoryImportLists(data!.id, param);
                if (resApi.Status) {
                    initData();
                    res.status = true;
                    res.message = resApi.Message;
                    return res;
                }
                res.message = resApi.Message;
                return res;
            } catch (error) {
                console.log(error)
            }
        }

        return res;
    }

    const onSubmitDraft = async (): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }
        if (data?.step === INVENTORY_IMPORT_STATUS.STATUS_NEW) {
            let resSub = await onSaveDataStep1(true);
            return resSub;
        }
        if (data?.step === INVENTORY_IMPORT_STATUS.STATUS_IN_PROGRESS) {
            let resSub = await onSaveDataStep2(true);
            return resSub;
        }
        return res;
    }

    const onSubmitStep = async (): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }
        if (data?.step === INVENTORY_IMPORT_STATUS.STATUS_NEW) {
            let resSub = await onSaveDataStep1(false);
            return resSub;
        }
        if (data?.step === INVENTORY_IMPORT_STATUS.STATUS_IN_PROGRESS) {
            let resSub = await onSaveDataStep2(undefined);
            return resSub;
        }
        return res;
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

            let resApi = await WarehouseAPI.uploadDocuments(dataDetail.id, formdata);
            if (resApi.Status) {
                let detail = await getDetailImport(dataDetail.id);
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
            let resApi = await WarehouseAPI.updateNameDocuments(dataDetail.id, data!.edit_document!.id, param);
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
            let resApi = await WarehouseAPI.deleteFileDocuments(dataDetail.id, param);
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
        setData: setData,
        onCreateNewImport: onCreateNewImport,
        onSubmitStep: onSubmitStep,
        onSubmitDraft: onSubmitDraft,
        uploadDocuments: uploadDocuments,
        editNameDocument: editNameDocument,
        deleteFileDocument: deleteFileDocument,
        openDetailImport: openDetailImport,
        clearData: clearData,
        rejectBill,
    }
}