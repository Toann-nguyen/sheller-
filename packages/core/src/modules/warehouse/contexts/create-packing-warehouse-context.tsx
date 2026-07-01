import { runInAction } from "mobx";
import { observer } from "mobx-react";
import moment from "moment";
import { createContext, useContext, useEffect, useState } from "react";
import { WarehouseAPI } from "../../../based/servers";
import { CreatePackingWarehouseModel, PackingOrderExtends, PackingPackageModel, PackingStatus, SaleOrderItemExtend } from "../../../based/servers/params/packing-warehouse.param";
import { CountingUnitQuantityModel, PACKING_WAREHOUSE_STATUS, ResponseUseCase, WAREHOUSE_PACKING_TYPE } from "../../../models";
import { useCoreStores } from "../../../stores";
import { useCreatePackingHooks } from "../hooks/use-create-packing-hook";
import { useManagementPackingWarehousesContext } from "./management-packing-state-context";


export type CreatePackingtWarehouseContextType = {
    data: CreatePackingWarehouseModel;
    configPackage: any;
    templateData: any;
    clearData: () => void
    nextStepAction: () => Promise<ResponseUseCase<any>>;
    packingOnePackage: (item: PackingOrderExtends) => void;
    onDeletePack: (code: string) => void;
    addPackage: (item: PackingOrderExtends) => void;
    addQtyToPackage: (product: SaleOrderItemExtend, pack: PackingPackageModel) => void;
    onDeleteItemInPack: (product: SaleOrderItemExtend, pack: PackingPackageModel) => void;
    saveData: () => Promise<ResponseUseCase<any>>;
    uploadDocuments: () => Promise<ResponseUseCase<any>>;
    deleteFileDocument: () => Promise<ResponseUseCase<any>>;
    editNameDocument: () => Promise<ResponseUseCase<any>>;
    rejectBill: () => void;
}

export const CreatePackingtWarehouseContext = createContext<CreatePackingtWarehouseContextType>(
    {
        data: new CreatePackingWarehouseModel(),
        configPackage: undefined,
        templateData: [],
        clearData: () => { },
        nextStepAction: () => new Promise(() => { }),
        packingOnePackage: () => { },
        onDeletePack: () => { },
        addPackage: () => { },
        addQtyToPackage: () => { },
        onDeleteItemInPack: () => { },
        saveData: () => new Promise(() => { }),
        uploadDocuments: () => new Promise(() => { }),
        deleteFileDocument: () => new Promise(() => { }),
        editNameDocument: () => new Promise(() => { }),
        rejectBill: () => { }
    }
)

export function useCreatePackingWarehousesContext(): CreatePackingtWarehouseContextType {
    return useContext(CreatePackingtWarehouseContext)
}

interface Iprop {
    children?: React.ReactNode;
}

export const CreatePackingWareHousesContextProvider = observer(({ children }: Iprop) => {
    const value = useProviderCreatePackingWarehouseContext()

    return <CreatePackingtWarehouseContext.Provider value={value}>
        {children}
    </CreatePackingtWarehouseContext.Provider>
})

const useProviderCreatePackingWarehouseContext = (): CreatePackingtWarehouseContextType => {
    const [data, setData] = useState<CreatePackingWarehouseModel>(new CreatePackingWarehouseModel())
    const [templateData, setTemplateData] = useState<any[]>([]);
    const { sessionStore } = useCoreStores();
    const { isCreateOrUpdate, itemUpdate, setItemUpdate } = useManagementPackingWarehousesContext()
    const { initData, configPackage, setConfigPackage, getDetailPack, convertProductToParam } = useCreatePackingHooks(data)

    useEffect(() => {
        WarehouseAPI.getTemplatePackage().then((res) => {
            setTemplateData(res.Data.data);
        })
    }, [])

    useEffect(() => {
        if (isCreateOrUpdate && itemUpdate) {
            data.id = itemUpdate.id;
            initData();
        }
    }, [itemUpdate])

    useEffect(() => {
        if (isCreateOrUpdate && !itemUpdate) {
            onCreateNewPackDraft()
        }
    }, [isCreateOrUpdate])

    useEffect(() => {
        if (isCreateOrUpdate)
            WarehouseAPI.getConfigPackage().then((res) => {
                if (res.Status) {
                    setConfigPackage(res.Data.data);
                }
            })
    }, [isCreateOrUpdate])

    const onCreateNewPackDraft = async () => {
        let param = {
            status: PACKING_WAREHOUSE_STATUS.STATUS_DRAFT,
            warehouse: {
                id: sessionStore.warehouse_working.id,
                name: sessionStore.warehouse_working.name,
            },
        }
        let resApi = await WarehouseAPI.createPackage(param);
        if (resApi.Status) {
            initData(resApi.Data.data)
        }
    }

    const nextStepAction = async (): Promise<ResponseUseCase<any>> => {
        let res = await saveData(true);
        if (res.status) {
            data.step += 1;
        }
        return res;

    }

    const addPackage = (item: PackingOrderExtends) => {
        runInAction(async () => {
            let packing = new PackingPackageModel();
            packing.products = [];
            packing.order_id = item.id;
            let packTemp = await data.getCodeAutoPack(item.id!)
            packing.code = packTemp.code;
            packing.id = packTemp.id;
            data.data_package = [...data.data_package, packing];
        })
    }
    const addQtyToPackage = (product: SaleOrderItemExtend, pack: PackingPackageModel) => {
        product.qty_packed = product.qty_packed.map((temp, index) => {
            let qtyPacking = product.qty_packing.find(x => x.counting_unit_id === temp.counting_unit_id);
            temp.qty = (temp.qty || 0) + (qtyPacking?.qtyInput || 0);
            return temp;
        });
        product.qty_packing = product.qty_packing.map((temp, index) => {
            temp.qty = temp.qty! - (temp.qtyInput || 0);
            return temp;
        });
        data.data_package = data.data_package.map((packTemp) => {
            if (packTemp.code === pack.code) {
                if (packTemp.products && packTemp.products.length > 0) {
                    let productExistInPackage = packTemp.products.find(x => x.sku == product.sku)
                    if (productExistInPackage) {
                        productExistInPackage.qty_in_pack = productExistInPackage.qty_in_pack.map((qty) => {
                            let qtyPacking = product.qty_packing.find(x => x.counting_unit_id === qty.counting_unit_id);
                            if (qtyPacking) {
                                let temp: any = {
                                    qty: (qtyPacking.qtyInput || 0) + (qty.qty || 0),
                                    counting_unit_id: qty.counting_unit_id,
                                    counting_unit_name: qty.counting_unit_name
                                }
                                qtyPacking.qtyInput = 0;
                                return temp;
                            } else {
                                return qty;
                            }
                        })
                    } else {
                        let productTemp = new SaleOrderItemExtend();
                        Object.assign(productTemp, product);
                        productTemp.qty_in_pack = productTemp.qty_packing.map((p) => {
                            let temp: any = {
                                qty: p.qtyInput,
                                counting_unit_id: p.counting_unit_id,
                                counting_unit_name: p.counting_unit_name
                            }
                            p.qtyInput = 0;
                            return temp;
                        })
                        packTemp.products = [...packTemp.products, productTemp];
                    }
                } else {
                    let productTemp = new SaleOrderItemExtend();
                    Object.assign(productTemp, product);
                    productTemp.qty_in_pack = productTemp.qty_packing.map((p) => {
                        let temp: any = {
                            qty: p.qtyInput,
                            counting_unit_id: p.counting_unit_id,
                            counting_unit_name: p.counting_unit_name
                        }
                        p.qtyInput = 0;
                        return temp;
                    })
                    packTemp.products = [productTemp];
                }
            }
            return packTemp;
        });
    }

    const packingOnePackage = async (item: PackingOrderExtends) => {

        let lstPackRemove = data.data_package.filter(x => x.order_id === item.id);
        lstPackRemove.forEach(p => {
            WarehouseAPI.deletePackageBill(p.id);
        })
        let packing = new PackingPackageModel();
        let items = item.sales_order_items?.map((obj) => {
            let param = new SaleOrderItemExtend();
            param = obj
            param.qty_in_pack = obj.quantity!.map(temp => {
                let p = new CountingUnitQuantityModel();
                p.qty = temp.qty_ordered
                p.counting_unit_id = temp.counting_unit_id
                p.counting_unit_name = temp.counting_unit_name
                return p
            });

            param.qty_packed = obj.quantity!.map(temp => {
                let p = new CountingUnitQuantityModel();
                p.qty = temp.qty_ordered
                p.counting_unit_id = temp.counting_unit_id
                p.counting_unit_name = temp.counting_unit_name
                return p

            });
            param.qty_packing = obj.qty_packing.map(temp => {
                let p = new CountingUnitQuantityModel();
                p.qty = 0
                p.counting_unit_id = temp.counting_unit_id
                p.counting_unit_name = temp.counting_unit_name
                return p
            });

            return param;
        });
        packing.products = items || [];
        packing.order_id = item.id;
        let packTemp = await data.getCodeAutoPack(item.id!)
        packing.code = packTemp.code;
        packing.id = packTemp.id;
        if (data.data_package.find(x => x.order_id === item.id)) {
            data.data_package = data.data_package.filter(x => x.order_id !== item.id)
        }

        data.data_package = [...data.data_package, packing];

    }
    const onDeletePack = async (code: string) => {
        let pack = data.data_package.find((x) => x.code === code);
        if (pack) {
            let result = data.order_selected.find((x) => x.id === pack?.order_id);
            if (result) {
                result.sales_order_items = result.sales_order_items?.map((item) => {
                    let product = pack?.products.find((x) => x.id === item.id);
                    if (product) {
                        item.qty_packing = item.qty_packing.map((qty) => {
                            let qtyPacking = product?.qty_in_pack.find(x => x.counting_unit_id === qty.counting_unit_id);
                            if (qtyPacking) {
                                qty.qty = qty.qty! + (qtyPacking.qty || 0);
                            }
                            return qty;
                        })
                        item.qty_packed = item.qty_packed.map((qty) => {
                            let qtyPacked = product?.qty_in_pack.find(x => x.counting_unit_id === qty.counting_unit_id);
                            if (qtyPacked) {
                                qty.qty = qty.qty! - (qtyPacked.qty || 0);
                            }
                            return qty;
                        })
                    }
                    return item;
                })
            }
        }
        data.data_package = data.data_package.filter((x) => x.code !== code);
        await WarehouseAPI.deletePackageBill(pack?.id);
    };

    const onDeleteItemInPack = (product: SaleOrderItemExtend, pack: PackingPackageModel) => {
        let result = data.order_selected.find((x) => x.id === pack?.order_id);
        if (result) {
            result.sales_order_items = result.sales_order_items?.map((item) => {
                if (product.product_id === item.product_id) {
                    item.qty_packing = item.qty_packing.map((qty) => {
                        let qtyPacking = product?.qty_in_pack.find(x => x.counting_unit_id === qty.counting_unit_id);
                        if (qtyPacking) {
                            qty.qty = qty.qty! + (qtyPacking.qty || 0);
                        }
                        return qty;
                    })
                    item.qty_packed = item.qty_packed.map((qty) => {
                        let qtyPacked = product?.qty_in_pack.find(x => x.counting_unit_id === qty.counting_unit_id);
                        if (qtyPacked) {
                            qty.qty = qty.qty! - (qtyPacked.qty || 0);
                        }
                        return qty;
                    })
                }
                return item;
            })
        }
        pack.products = pack.products.filter(x => x.id !== product.id)
    };



    const onSaveData = async (isNext?: boolean): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }
        let param: any = {
            status: isNext ? data.step + 1 : data.step,
            reason_type: data.type,
            storekeeper: data.storekeeper,
            packing_by: data.packing_by,
            warehouse: {
                id: data.warehouse?.id,
                name: data.warehouse?.name
            },
            packing_at: data.step == PACKING_WAREHOUSE_STATUS.STATUS_PACKING ? moment() : undefined,
            due_date: moment(data.due_date).format("YYYY-MM-DD"),
            order_ids: data.order_selected.map((x => x.id)),
            packages: [],
            order_info: data.order_selected.map((x => {
                return {
                    id: x.id,
                    code: x.code,
                    created_at: x.created_at,
                    sales_order_items: x.sales_order_items,
                    shipping_vendor: x.shipping_vendor,
                    buyer_phone_number: x.buyer_phone_number,
                    buyer_name: x.buyer_name,
                    buyer_address: x.buyer_address
                }
            })),
        }

        let packages: any[] = data.data_package?.map((item) => {

            let products = item.products?.map((obj) => {
                let product = {
                    product_id: obj.product_id,
                    product_name: obj.name,
                    product_sku: obj.sku,
                    product_barcode: obj.barcode,
                    expected_qty: obj.qty_in_pack,
                    real_qty: obj.real_qty,
                    counting_units: obj.counting_units,
                    quality: obj.quality
                }
                return product;
            })
            let objTemp = {
                id: item.id,
                packing_lists_id: data.id,
                order_id: item.order_id,
                order_info: {
                    id: item.order_id,
                    code: data.order_selected.find(x => x.id === item.order_id)?.code,
                    created_at: data.order_selected.find(x => x.id === item.order_id)?.created_at
                },
                warehouse: {
                    id: data.warehouse?.id,
                    name: data.warehouse?.name,
                },
                //  data step minus one becasue layout change to step 5 but we are call api at step 5 so must ninus one
                status: data.step == PACKING_WAREHOUSE_STATUS.STATUS_PACKING ? item.packing_status : PackingStatus.STATUS_NEW,
                template: item.config?.id_template ? {
                    id: item.config?.id_template,
                    name: item.config?.name,
                } : undefined,
                specification: item.config?.specifications ? {
                    id: item.config?.specifications?.id,
                    name: item.config?.specifications?.name,
                } : undefined,
                material: item.config?.material ? {
                    id: item.config?.material?.id,
                    name: item.config?.material?.name
                } : undefined,
                ship_vendor_code: data.order_selected.find(x => x.id === item.order_id)?.shipping_vendor?.business_code,
                width: item.config?.width,
                height: item.config?.height,
                long: item.config?.long,
                weight: item.config?.weight,
                products: products,
            }
            return objTemp;
        });
        param.packages = packages;
        let resApi = await WarehouseAPI.updatePackage(data!.id, param);
        if (resApi.Status) {
            initData();
            res.status = true;
            res.message = resApi.Message;
            return res
        }
        res.message = resApi.Message;
        return res;
    }

    const saveDataCombo = async (isNext?: boolean) => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }
        let param: any = {
            storekeeper: data.storekeeper,
            packing_by: data.packing_by,
            warehouse: {
                id: data.warehouse?.id,
                name: data.warehouse?.name
            },
            status: isNext ? data.step + 1 : data.step,
            // packing_at: moment(data.packing_at).format("YYYY-MM-DD"),
            packing_at: data.step == PACKING_WAREHOUSE_STATUS.STATUS_PACKING ? moment() : undefined,
            due_date: moment(data.due_date).format("YYYY-MM-DD"),
            reason_type: data.type,
            request_packing_ids: data.dataComboProduct.length > 0 ? data.dataComboProduct.filter(x => x.type_temp != "other").map((x => x.id)) : [],
            request_packing_info: data.dataComboProduct.length > 0 ? data.dataComboProduct.filter(x => x.type_temp != "other").map((x => {
                return {
                    id: x.id,
                    code: x.code,
                    created_at: x.created_at,
                }
            })) : [],
            groups_bundles: [],
            reference_type: data.reference_type,
        }

        param.groups_bundles = convertProductToParam(data.dataComboProduct);

        let resApi = await WarehouseAPI.updatePackage(data!.id, param);
        if (resApi.Status) {
            initData();
            res.status = true;
            res.message = resApi.Message;
            return res
        }
        res.message = resApi.Message;
        return res;
    }

    const saveDataNewProduct = async (isNext?: boolean) => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }
        let param: any = {
            status: isNext ? data.step + 1 : data.step,
            reason_type: data.type,
            storekeeper: data.storekeeper,
            packing_by: data.packing_by,
            warehouse: {
                id: data.warehouse?.id,
                name: data.warehouse?.name
            },
            packing_at: data.step == PACKING_WAREHOUSE_STATUS.STATUS_PACKING ? moment() : undefined,
            due_date: moment(data.due_date).format("YYYY-MM-DD"),
            request_packing_ids: data.dataNewProduct.length > 0 ? data.dataNewProduct.filter(x => x.type_temp != "other").map((x => x.id)) : [],
            request_packing_info: data.dataNewProduct.length > 0 ? data.dataNewProduct.filter(x => x.type_temp != "other").map((x => {
                return {
                    id: x.id,
                    code: x.code,
                    created_at: x.created_at,
                }
            })) : [],
            groups_bundles: [],
            reference_type: data.reference_type
        }

        param.groups_bundles = convertProductToParam(data.dataNewProduct)
        let resApi = await WarehouseAPI.updatePackage(data!.id, param);
        if (resApi.Status) {
            initData();
            res.status = true;
            res.message = resApi.Message;
            return res
        }
        res.message = resApi.Message;
        return res;
    }

    const saveData = async (isNext?: boolean): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }
        if (data.type === WAREHOUSE_PACKING_TYPE.COMBO)
            res = await saveDataCombo(isNext)
        if (data.type === WAREHOUSE_PACKING_TYPE.ORDER)
            res = await onSaveData(isNext)
        if (data.type === WAREHOUSE_PACKING_TYPE.NEW_PRODUCT)
            res = await saveDataNewProduct(isNext)
        return res;
    }

    const clearData = () => {
        setItemUpdate(undefined)
        let newData = new CreatePackingWarehouseModel();
        Object.assign(data, newData);
    }

    const uploadDocuments = async (): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }

        if (data.id) {
            var formdata = new FormData();

            data.file_documents?.map(x => {
                let item = new File([x], x?.name!, {
                    type: x!.type,
                });
                formdata.append("files[]", item);
                formdata.append("type", "1");
            })

            let resApi = await WarehouseAPI.uploadDocumentsPacking(data.id, formdata);
            if (resApi.Status) {
                let detail = await getDetailPack(data.id);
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
        if (data.id) {
            let resApi = await WarehouseAPI.updateNameDocumentsPacking(data.id, data!.edit_document!.id, param);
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

        if (data.id) {
            let resApi = await WarehouseAPI.deleteFileDocumentsPacking(data.id, param);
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

    const rejectBill = async () => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }
        let resApi = await WarehouseAPI.cancelPackage(data!.id);
        if (resApi.Status) {
            initData();
            res.status = true;
            res.message = resApi.Message;
            return res
        }
        res.message = resApi.Message;
        return res;
    }

    return {
        rejectBill,
        data: data,
        nextStepAction: nextStepAction,
        packingOnePackage,
        onDeletePack,
        addPackage,
        addQtyToPackage,
        onDeleteItemInPack,
        configPackage,
        saveData,
        templateData,
        clearData: clearData,
        deleteFileDocument,
        editNameDocument,
        uploadDocuments,

    }
}