import { runInAction } from "mobx";
import moment from "moment";
import { createContext, useContext, useEffect, useState } from "react";
import { CreateInventoryModel, HistoryUpdate, INVENTORY_OPTION_TYPE, INVENTORY_STATUS, INVENTORY_TYPE, IPositionModel, IQuantityModel, InventoryOrderModel, InventoryPackageExtend, InventoryProductModel, InventoryTransitBillModel, PROCESSING_STATUS, WarehouseAPI } from "../../../based/servers";
import { InventoryListModel, ResponseUseCase, TRANSFER_TYPE } from "../../../models";
import { useCoreStores } from "../../../stores";
import { useManagementInventoryWarehousesContext } from "./management-inventory-state-context";
interface Iprop {
    children?: React.ReactNode;
}

export type CreateInventoryContextType = {
    data: CreateInventoryModel,
    initData: () => void;
    onSaveData: () => Promise<ResponseUseCase<any>>;
    onSubmitStep: () => Promise<ResponseUseCase<any>>;
    onCancelBill: () => Promise<ResponseUseCase<any>>;
    onClear: () => void;
    openDetailImport: () => void;
    onCallback: (result: boolean) => void;
    uploadDocuments: () => Promise<ResponseUseCase<any>>;
    editNameDocument: () => Promise<ResponseUseCase<any>>;
    deleteFileDocument: () => Promise<ResponseUseCase<any>>;
}



export const CreateInventoryContext = createContext<CreateInventoryContextType>(
    {
        data: new CreateInventoryModel(),
        initData: () => { throw "" },
        onSaveData: (productId?: any) => new Promise(() => { }),
        onSubmitStep: () => new Promise(() => { }),
        onCancelBill: () => new Promise(() => { }),
        onClear: () => { },
        openDetailImport: () => { },
        onCallback: (result: boolean) => { },
        uploadDocuments: () => new Promise(() => { }),
        editNameDocument: () => new Promise(() => { }),
        deleteFileDocument: () => new Promise(() => { }),
    }

)

export function useCreateInventorysContext(): CreateInventoryContextType {
    return useContext(CreateInventoryContext)
}


export const CreateInventoryContextProvider = ({ children }: Iprop) => {
    const zoomUsValue = useProviderCreateInventoryContext()

    return <CreateInventoryContext.Provider value={zoomUsValue}>{children}</CreateInventoryContext.Provider>
}


const useProviderCreateInventoryContext = (): CreateInventoryContextType => {
    const [data, setData] = useState<CreateInventoryModel>(new CreateInventoryModel())
    const { isCreateOrUpdate, itemUpdate, setCreateOrUpdate, setItemUpdate } = useManagementInventoryWarehousesContext()
    const { sessionStore } = useCoreStores();
    const [dataDetail, setDataDetail] = useState<InventoryListModel>()
    const onClear = () => {
        setData(new CreateInventoryModel())
        setCreateOrUpdate(false)
        setItemUpdate(undefined)
    }

    const onCreateInventory = async () => {
        let param = {
            status: INVENTORY_STATUS.STATUS_DRAFT,
            warehouse:
            {
                id: sessionStore.warehouse_working.id,
                name: sessionStore.warehouse_working.name
            }
        }
        let resApi = await WarehouseAPI.addInventoryBillDraft(param);
        if (resApi.Status) {
            data!.id = resApi.Data.data.id;
            initData()
        }
    }

    const getDetailInventory = async (id) => {
        let res = await WarehouseAPI.getDetailInventoryBill(id);
        if (res.Status) {
            return res.Data.data;
        }
        return undefined;
    }

    const initData = async () => {
        let resDetail = await getDetailInventory(data.id)
        if (resDetail) {
            setDataDetail(resDetail)
            data.id = resDetail.id
            data.step = resDetail.status == INVENTORY_STATUS.STATUS_DRAFT ? INVENTORY_STATUS.STATUS_NEW : resDetail.status
            data.warehouse = resDetail.warehouse;
            data.storekeeper = resDetail.storekeeper;
            if (!resDetail.storekeeper.id) {
                data.storekeeper = {
                    id: sessionStore.warehouse_working.managed_by.id,
                    fullname: sessionStore.warehouse_working.managed_by.fullname
                }
            }
            data.code = resDetail.code
            data.barcode_url = resDetail.barcode_url
            data.checking_by = resDetail.checking_by.id == null ? undefined : resDetail.checking_by
            data.status_title = resDetail.status_title
            data.due_date = resDetail.due_date ? resDetail.due_date : moment().format("YYYY-MM-DD")
            data.created_by = resDetail.created_by
            data.created_at = resDetail.created_at
            data.referece_type = convertReasonTypeToReference(resDetail.reason_type)?.ref
            data.option_type = convertReasonTypeToReference(resDetail.reason_type)?.opt
            data.products = []
            data.orders = []
            data.transit_bill = []

            if (resDetail.stock_transfer_list_info && resDetail.stock_transfer_list_info.length > 0) {
                data.transfer_type = resDetail.stock_transfer_list_info[0].reason_type
            }

            let productMaping: InventoryProductModel[] = []
            if (resDetail.products.length > 0) {
                productMaping = resDetail?.products?.map(product => {
                    let newProduct = new InventoryProductModel()
                    newProduct.order_id = product.order_id
                    newProduct.stock_transfer_list_id = product.stock_transfer_list_id
                    newProduct.warehouse_block_id = product.warehouse_block_id
                    newProduct.counting_units = product.counting_units
                    newProduct.id_update = product.id
                    newProduct.sku = product.sku
                    newProduct.name = product.name
                    newProduct.barcode = product.barcode
                    newProduct.id = product.product_id
                    newProduct.image_ids = product.image_ids
                    newProduct.quality = product.quality
                    newProduct.isChosePosition = product.undefined_location
                    newProduct.package_info = product.package_info

                    let viewHistory = new HistoryUpdate()
                    viewHistory.last_update = product.qty_api_call_time
                    viewHistory.recent_update_quality = product.quality
                    viewHistory.recent_update_quantitty = product?.inventory_current_quantity
                    viewHistory.recent_update_position = product?.inventory_current_quantity

                    let firstQuantity = new IQuantityModel()
                    if (product.counting_units && product.counting_units.length > 0) {
                        firstQuantity.unit = product.counting_units[0]
                    }

                    newProduct.viewHistory = viewHistory
                    newProduct.real_qty_checking = [firstQuantity]
                    newProduct.expected_quantity = []
                    newProduct.positions = []

                    if (product.expected_qty && product.expected_qty.length > 0) {
                        newProduct.expected_quantity = product.expected_qty?.map(el => {
                            let newQuantityObject = new IQuantityModel()
                            newQuantityObject.quantity = el.qty
                            newQuantityObject.unit = { id: el.counting_unit_id, name: el.counting_unit_name }
                            return newQuantityObject
                        })
                    }

                    if (product.qty_detail && product.qty_detail.length > 0) {
                        newProduct.real_qty_checking = product.qty_detail?.map(el => {
                            let newQuantityObject = new IQuantityModel()
                            newQuantityObject.quantity = el.qty
                            newQuantityObject.unit = { id: el.counting_unit_id, name: el.counting_unit_name }
                            return newQuantityObject
                        })
                    }

                    if (product.locations && product.locations.length > 0) {
                        newProduct.positions = product.locations.map(el => {
                            let newPosition = new IPositionModel()
                            newPosition.id = el.warehouse_block_id
                            newPosition.name = el.warehouse_block_name
                            if (el.qty && el.qty.length > 0) {
                                newPosition.quantitiesCombo = el.qty?.map(el => {
                                    let newQuantityObject = new IQuantityModel()
                                    newQuantityObject.quantity = el.qty
                                    newQuantityObject.unit = { id: el.counting_unit_id, name: el.counting_unit_name }
                                    return newQuantityObject
                                })
                            }
                            return newPosition
                        })
                    }

                    return newProduct
                })
            }

            if (data.referece_type === INVENTORY_TYPE.CHECK_PRODUCT && data.option_type === INVENTORY_OPTION_TYPE.BY_PRODUCT) {
                data.products = productMaping
            }
            if (data.referece_type === INVENTORY_TYPE.CHECK_ORDER) {
                if (resDetail.order_info && resDetail.order_info.length > 0) {
                    data.orders = resDetail.order_info.map(order => {
                        let newOrder = { ...new InventoryOrderModel(), ...order }
                        newOrder.products = productMaping.filter(product => product.order_id == order.id)
                        return newOrder
                    })
                }
            }
            if (data.referece_type === INVENTORY_TYPE.CHECK_TRANSITION && data.transfer_type == TRANSFER_TYPE.PRODUCT) {
                if (resDetail.stock_transfer_list_info && resDetail.stock_transfer_list_info.length > 0) {
                    data.transit_bill = resDetail.stock_transfer_list_info.map(transitObj => {
                        let newTransition = { ...new InventoryTransitBillModel(), ...transitObj }
                        newTransition.products = productMaping.filter(product => product.stock_transfer_list_id == transitObj.id)
                        return newTransition
                    })
                }
            }
            if (data.referece_type === INVENTORY_TYPE.CHECK_TRANSITION && data.transfer_type == TRANSFER_TYPE.PACKAGE) {
                if (resDetail.stock_transfer_list_info && resDetail.stock_transfer_list_info.length > 0) {
                    data.transit_bill = resDetail.stock_transfer_list_info.map(transitObj => {
                        let newTransitObj = { ...new InventoryTransitBillModel(), ...transitObj }
                        newTransitObj.packages = productMaping.filter(product => product.stock_transfer_list_id == transitObj.id).map(el => {
                            let newPackage = Object.assign(new InventoryPackageExtend(), el.package_info)
                            newPackage.id_update = el.id
                            newPackage.quality = el.quality
                            newPackage.isChosePosition = el.isChosePosition
                            if (el.positions && el.positions.length > 0) {
                                newPackage.position = { id: el.positions[0].id as number, name: el.positions[0].name as string }
                            }
                            return newPackage
                        })
                        return newTransitObj
                    })
                }
            }
        }
    }

    const converrtDataRefToReasonType = (ref_type, opt_type?: any) => {
        let reason_type: number | undefined = undefined
        if (ref_type == INVENTORY_TYPE.CHECK_PRODUCT && opt_type == INVENTORY_OPTION_TYPE.BY_PRODUCT) {
            reason_type = 1
        }
        if (ref_type == INVENTORY_TYPE.CHECK_PRODUCT && opt_type == INVENTORY_OPTION_TYPE.BY_POSITION) {
            reason_type = 2
        }
        if (ref_type == INVENTORY_TYPE.CHECK_ORDER) {
            reason_type = 3
        }
        if (ref_type == INVENTORY_TYPE.CHECK_TRANSITION) {
            reason_type = 4
        }
        return reason_type
    }

    const convertReasonTypeToReference = (reason_type) => {
        if (reason_type == 1) {
            return { ref: 1, opt: 1 }
        }
        if (reason_type == 2) {
            return { ref: 1, opt: 2 }
        }
        if (reason_type == 3) {
            return { ref: 2, opt: -1 }
        }
        if (reason_type == 4) {
            return { ref: 3, opt: -1 }
        }
        return { ref: 1, opt: 1 }
    }

    const onSubmitStep = async (): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }
        if (data?.step === INVENTORY_STATUS.STATUS_NEW) {
            let resSub = await onSaveDataStep1(undefined);
            return resSub;
        }
        if (data?.step === INVENTORY_STATUS.STATUS_IN_PROGRESS) {
            let resSub = await onSaveDataStep2(undefined);
            return resSub;
        }
        return res;
    }

    const onSaveDataStep1 = async (isDraft): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }
        if (data!.id) {
            let param: any = {
                storekeeper: {
                    id: data!.storekeeper?.id,
                    fullname: data!.storekeeper?.fullname,
                },
                warehouse: {
                    id: data?.warehouse?.id,
                    name: data?.warehouse?.name
                },
                due_date: moment(data.due_date).format('YYYY-MM-DD'),
                checking_by: {
                    id: data.checking_by?.id,
                    fullname: data.checking_by?.fullname,
                },
                reason_type: converrtDataRefToReasonType(data.referece_type, data.option_type),
                status: isDraft ? INVENTORY_STATUS.STATUS_NEW : INVENTORY_STATUS.STATUS_IN_PROGRESS,
                products: [] as any[]
            }

            if (data.referece_type === INVENTORY_TYPE.CHECK_PRODUCT && data.option_type === INVENTORY_OPTION_TYPE.BY_PRODUCT) {
                param.products = data!.products?.map((el, index) => {
                    return {
                        "id": el.id_update,
                        "stock_transfer_list_id": null,
                        "warehouse_block_id": null,
                        "order_id": null,
                        "product_id": el.id,
                        "name": el.name,
                        "sku": el.sku,
                        "barcode": el.barcode,
                        "image_ids": el.image_ids,
                        "counting_units": el.counting_units,
                        "inventory_status": data.step,
                        "status": PROCESSING_STATUS.UN_CHECK,
                        "quality": null,
                        "package_info": null,
                        "expected_qty": null,
                        "qty_detail": null,
                        "undefined_location": null,
                        "locations": null,
                        "processing_status": null,
                        "processing_notes": null,
                        "processing_solution": null,
                        "sync_quantity": 0,
                        "sync_quality": 0,
                        "sync_location": 0,
                    }
                })
                param.order_ids = undefined;
                param.order_info = undefined;
                param.stock_transfer_list_ids = undefined
                param.stock_transfer_list_info = undefined;
                param.warehouse_block_list_ids = undefined;

            }

            if (data.referece_type === INVENTORY_TYPE.CHECK_ORDER) {
                let products: any[] = []

                data.orders.forEach(el => {
                    el.products?.forEach(pro => {
                        let product = {
                            "id": pro.id_update,
                            "stock_transfer_list_id": null,
                            "warehouse_block_id": null,
                            "order_id": el.id,
                            "product_id": pro.id,
                            "name": pro.name,
                            "sku": pro.sku,
                            "barcode": pro.barcode,
                            "image_ids": pro.image_ids,
                            "counting_units": pro.counting_units,
                            "inventory_status": data.step,
                            "expected_qty": pro.expected_quantity?.map(el => {
                                return {
                                    "qty": el.quantity,
                                    "counting_unit_id": el.unit?.id,
                                    "counting_unit_name": el.unit?.name
                                }
                            }),
                            "status": PROCESSING_STATUS.UN_CHECK,
                            "quality": null,
                            "package_info": null,
                            "qty_detail": null,
                            "undefined_location": null,
                            "locations": null,
                            "processing_status": null,
                            "processing_notes": null,
                            "processing_solution": null,
                            "sync_quantity": 0,
                            "sync_quality": 0,
                            "sync_location": 0,
                        }
                        products.push(product)
                    })
                })

                param.products = products
                param.order_ids = data.orders.map(e => e.id);
                param.order_info = data.orders.map(el => {
                    return {
                        "id": el.id,
                        "code": el.code,
                        "created_at": el.created_at,
                    }
                });
                param.stock_transfer_list_ids = undefined
                param.stock_transfer_list_info = undefined;
                param.warehouse_block_list_ids = undefined;

            }

            if (data.referece_type === INVENTORY_TYPE.CHECK_TRANSITION && data.transfer_type == TRANSFER_TYPE.PRODUCT) {
                let products: any[] = []

                data.transit_bill.forEach(el => {
                    el.products?.forEach(pro => {
                        let product = {
                            "id": pro.id_update,
                            "stock_transfer_list_id": el.id,
                            "warehouse_block_id": null,
                            "order_id": null,
                            "product_id": pro.id,
                            "name": pro.name,
                            "sku": pro.sku,
                            "barcode": pro.barcode,
                            "image_ids": pro.image_ids,
                            "counting_units": pro.counting_units,
                            "expected_qty": pro.expected_quantity?.map(el => {
                                return {
                                    "qty": el.quantity,
                                    "counting_unit_id": el.unit?.id,
                                    "counting_unit_name": el.unit?.name
                                }
                            }),
                            "inventory_status": data.step,
                            "status": PROCESSING_STATUS.UN_CHECK,
                            "quality": null,
                            "package_info": null,
                            "qty_detail": null,
                            "undefined_location": null,
                            "locations": null,
                            "processing_status": null,
                            "processing_notes": null,
                            "processing_solution": null,
                            "sync_quantity": 0,
                            "sync_quality": 0,
                            "sync_location": 0,
                        }
                        products.push(product)
                    })
                })

                param.products = products
                param.stock_transfer_list_ids = data.transit_bill.map(e => e.id);
                param.stock_transfer_list_info = data.transit_bill.map(el => {
                    return {
                        "id": el.id,
                        "code": el.code,
                        "created_at": el.created_at,
                        "reason_type": el.reason_type
                    }
                });
                param.warehouse_block_list_ids = undefined;
                param.order_ids = undefined
                param.order_info = undefined

            }

            if (data.referece_type === INVENTORY_TYPE.CHECK_TRANSITION && data.transfer_type == TRANSFER_TYPE.PACKAGE) {
                let packages: any[] = []

                data.transit_bill.forEach(el => {
                    el.packages?.forEach(item => {
                        let pack = {
                            "id": item.id_update,
                            "order_id": null,
                            "stock_transfer_list_id": el.id,
                            "warehouse_block_id": null,
                            "product_id": null,
                            "name": null,
                            "sku": null,
                            "barcode": null,
                            "image_ids": null,
                            "counting_units": null,
                            "status": PROCESSING_STATUS.UN_CHECK,
                            "quality": null,
                            "expected_qty": null,
                            "undefined_location": null,
                            "inventory_status": data.step,
                            "package_info": {
                                "id": item?.id,
                                "code": item?.code,
                                "order_id": item?.order_id,
                                "order_info": {
                                    "id": item?.order_info?.id,
                                    "code": item?.order_info?.code,
                                    "created_at": item?.order_info?.created_at
                                },
                                "warehouse": {
                                    "id": item?.warehouse?.id,
                                    "name": item?.warehouse?.name
                                },
                                "status": item?.status,
                                "template": {
                                    "id": item?.template_id,
                                    "name": item?.template_name
                                },
                                "specification": {
                                    "id": item?.specification_id,
                                    "name": item?.specification_name
                                },
                                "material": {
                                    "id": item?.material_id,
                                    "name": item?.material_name
                                },
                                "long": item?.long,
                                "width": item?.width,
                                "height": item?.height,
                                "weight": item?.weight,
                                "products": item?.products,
                            },
                            "sync_quantity": 0,
                            "sync_quality": 0,
                            "sync_location": 0,
                        }
                        packages.push(pack)
                    })
                })

                param.products = packages
                param.stock_transfer_list_ids = data.transit_bill.map(e => e.id);
                param.stock_transfer_list_info = data.transit_bill.map(el => {
                    return {
                        "id": el.id,
                        "code": el.code,
                        "created_at": el.created_at,
                        "reason_type": el.reason_type
                    }
                });
                param.order_ids = undefined
                param.order_info = undefined
                param.warehouse_block_list_ids = undefined;

            }


            let resApi = await WarehouseAPI.updateDetailInventory(data!.id, param);
            if (resApi.Status) {
                isDraft ? undefined : initData()
                res.status = true;
                res.message = resApi.Message;
            } else {
                res.message = resApi.Message;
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
        if (data!.id) {
            let param: any = {
                storekeeper: {
                    id: data?.storekeeper?.id,
                    fullname: data?.storekeeper?.fullname,
                },
                warehouse: {
                    id: data?.warehouse?.id,
                    name: data?.warehouse?.name
                },
                due_date: moment(data.due_date).format('YYYY-MM-DD'),
                checking_by: {
                    id: data!.checking_by!.id,
                    fullname: data!.checking_by!.fullname,
                },
                reason_type: converrtDataRefToReasonType(data.referece_type, data.option_type),
                status: isDraft ? INVENTORY_STATUS.STATUS_IN_PROGRESS : INVENTORY_STATUS.STATUS_FINISHED,
                products: []
            }

            if (data.referece_type === INVENTORY_TYPE.CHECK_PRODUCT && data.option_type === INVENTORY_OPTION_TYPE.BY_PRODUCT) {

                param.products = data!.products.map((el, index) => {
                    return {
                        "id": el.id_update,
                        "product_id": el.id,
                        "name": el.name,
                        "sku": el.sku,
                        "barcode": el.barcode,
                        "image_ids": el.image_ids,
                        "counting_units": el.counting_units,
                        "status": isDraft ? PROCESSING_STATUS.UN_CHECK : data.step == INVENTORY_STATUS.STATUS_IN_PROGRESS ? PROCESSING_STATUS.COMPLETE : PROCESSING_STATUS.UN_CHECK,
                        "quality": el.quality,
                        "expected_qty": el.expected_quantity?.map(el => {
                            return {
                                "qty": el.quantity,
                                "counting_unit_id": el.unit?.id,
                                "counting_unit_name": el.unit?.name
                            }
                        }),
                        "qty_detail": el.real_qty_checking?.map(qty => {
                            return {
                                "qty": qty.quantity,
                                "counting_unit_id": qty.unit?.id,
                                "counting_unit_name": qty.unit?.name
                            }

                        }),
                        "undefined_location": el.isChosePosition,
                        "locations": el.isChosePosition ? el.positions.map(local => {
                            return {
                                "warehouse_block_id": local?.id,
                                "warehouse_block_name": local?.name,
                                "qty": local.quantitiesCombo?.map(qt => {
                                    return {
                                        "qty": qt.quantity,
                                        "counting_unit_id": qt.unit?.id,
                                        "counting_unit_name": qt.unit?.name
                                    }
                                })
                            }
                        }) : undefined,
                        "inventory_status": data.step,
                        "processing_status": undefined,
                        "processing_notes": undefined,
                        "processing_solution": undefined,
                        "sync_quantity": isDraft ? 0 : data.step == INVENTORY_STATUS.STATUS_IN_PROGRESS ? 1 : 0,
                        "sync_quality": isDraft ? 0 : data.step == INVENTORY_STATUS.STATUS_IN_PROGRESS ? 1 : 0,
                        "sync_location": isDraft ? 0 : data.step == INVENTORY_STATUS.STATUS_IN_PROGRESS ? 1 : 0
                    }
                })

            }

            if (data.referece_type === INVENTORY_TYPE.CHECK_ORDER) {
                let products: any[] = []

                data.orders.forEach(el => {
                    el.products?.forEach(pro => {
                        let product = {
                            "id": pro.id_update,
                            "order_id": el.id,
                            "stock_transfer_list_id": null,
                            "warehouse_block_id": null,
                            "product_id": pro.id,
                            "name": pro.name,
                            "sku": pro.sku,
                            "barcode": pro.barcode,
                            "image_ids": pro.image_ids,
                            "counting_units": pro.counting_units,
                            "status": isDraft ? PROCESSING_STATUS.UN_CHECK : data.step == INVENTORY_STATUS.STATUS_IN_PROGRESS ? PROCESSING_STATUS.COMPLETE : PROCESSING_STATUS.UN_CHECK,
                            "quality": pro.quality,
                            "qty_detail": pro.real_qty_checking?.map(el => {
                                return {
                                    "qty": el.quantity,
                                    "counting_unit_id": el.unit?.id,
                                    "counting_unit_name": el.unit?.name
                                }
                            }),
                            "expected_qty": pro.expected_quantity?.map(el => {
                                return {
                                    "qty": el.quantity,
                                    "counting_unit_id": el.unit?.id,
                                    "counting_unit_name": el.unit?.name
                                }
                            }),
                            "undefined_location": pro.isChosePosition,
                            "locations": pro.isChosePosition ? pro.positions.map(local => {
                                return {
                                    "warehouse_block_id": local.id,
                                    "warehouse_block_name": local.name,
                                    "qty": local.quantitiesCombo?.map(qty => {
                                        return {
                                            "qty": qty.quantity,
                                            "counting_unit_id": qty.unit?.id,
                                            "counting_unit_name": qty.unit?.name
                                        }
                                    })
                                }
                            }) : undefined,
                            "inventory_status": data.step,
                            "processing_status": undefined,
                            "processing_notes": undefined,
                            "processing_solution": undefined,
                            "sync_quantity": isDraft ? 0 : 1,
                            "sync_quality": isDraft ? 0 : 1,
                            "sync_location": isDraft ? 0 : 1
                        }
                        products.push(product)
                    })
                })
                param.products = products
            }

            if (data.referece_type === INVENTORY_TYPE.CHECK_TRANSITION && data.transfer_type === TRANSFER_TYPE.PRODUCT) {
                let products: any[] = []
                data.transit_bill.forEach(el => {
                    el.products?.forEach(pro => {
                        let product = {
                            "id": pro.id_update,
                            "order_id": null,
                            "stock_transfer_list_id": el.id,
                            "warehouse_block_id": null,
                            "product_id": pro.id,
                            "name": pro.name,
                            "sku": pro.sku,
                            "barcode": pro.barcode,
                            "image_ids": pro.image_ids,
                            "counting_units": pro.counting_units,
                            "status": isDraft ? PROCESSING_STATUS.UN_CHECK : data.step == INVENTORY_STATUS.STATUS_IN_PROGRESS ? PROCESSING_STATUS.COMPLETE : PROCESSING_STATUS.UN_CHECK,
                            "quality": pro.quality,
                            "expected_qty": pro.expected_quantity?.map(el => {
                                return {
                                    "qty": el.quantity,
                                    "counting_unit_id": el.unit?.id,
                                    "counting_unit_name": el.unit?.name
                                }
                            }),
                            "qty_detail": pro.real_qty_checking?.map(el => {
                                return {
                                    "qty": el.quantity,
                                    "counting_unit_id": el.unit?.id,
                                    "counting_unit_name": el.unit?.name
                                }
                            }),
                            "undefined_location": pro.isChosePosition,
                            "locations": pro.isChosePosition ? pro.positions.map(local => {
                                return {
                                    "warehouse_block_id": local?.id,
                                    "warehouse_block_name": local?.name,
                                    "qty": local.quantitiesCombo?.map(qty => {
                                        return {
                                            "qty": qty.quantity,
                                            "counting_unit_id": qty.unit?.id,
                                            "counting_unit_name": qty.unit?.name
                                        }
                                    })
                                }
                            }) : undefined,
                            "inventory_status": data.step,
                            "processing_status": undefined,
                            "processing_notes": undefined,
                            "processing_solution": undefined,
                            "sync_quantity": isDraft ? 0 : 1,
                            "sync_quality": isDraft ? 0 : 1,
                            "sync_location": isDraft ? 0 : 1,
                        }
                        products.push(product)
                    })
                })
                param.products = products
            }

            if (data.referece_type === INVENTORY_TYPE.CHECK_TRANSITION && data.transfer_type === TRANSFER_TYPE.PACKAGE) {
                let products: any[] = []
                data.transit_bill.forEach(el => {
                    el.packages?.forEach(pack => {
                        let newPack = {
                            "id": pack.id_update,
                            "stock_transfer_list_id": el.id,
                            "order_id": null,
                            "warehouse_block_id": null,
                            "product_id": null,
                            "name": null,
                            "sku": null,
                            "barcode": null,
                            "image_ids": null,
                            "counting_units": null,
                            "expected_qty": null,
                            "qty_detail": null,
                            "quality": pack.quality,
                            "status": isDraft ? PROCESSING_STATUS.UN_CHECK : data.step == INVENTORY_STATUS.STATUS_IN_PROGRESS ? PROCESSING_STATUS.COMPLETE : PROCESSING_STATUS.UN_CHECK,
                            "undefined_location": pack.isChosePosition,
                            "locations": pack.isChosePosition ?
                                [{
                                    "warehouse_block_id": pack.position?.id,
                                    "warehouse_block_name": pack.position?.name,
                                }]
                                : undefined,
                            "inventory_status": data.step,
                            "processing_status": undefined,
                            "processing_notes": undefined,
                            "processing_solution": undefined,
                            "sync_quantity": isDraft ? 0 : 1,
                            "sync_quality": isDraft ? 0 : 1,
                            "sync_location": isDraft ? 0 : 1,
                            "package_info": {
                                "id": pack?.id,
                                "code": pack?.code,
                                "order_id": pack?.order_id,
                                "order_info": {
                                    "id": pack?.order_info?.id,
                                    "code": pack?.order_info?.code,
                                    "created_at": pack?.order_info?.created_at
                                },
                                "warehouse": {
                                    "id": pack?.warehouse?.id,
                                    "name": pack?.warehouse?.name
                                },
                                "status": pack?.status,
                                "template": {
                                    "id": pack?.template_id,
                                    "name": pack?.template_name
                                },
                                "specification": {
                                    "id": pack?.specification_id,
                                    "name": pack?.specification_name
                                },
                                "material": {
                                    "id": pack?.material_id,
                                    "name": pack?.material_name
                                },
                                "long": pack?.long,
                                "width": pack?.width,
                                "height": pack?.height,
                                "weight": pack?.weight,
                                "products": pack?.products,
                            },
                        }
                        products.push(newPack)
                    })
                })
                param.products = products
            }

            let resApi = await WarehouseAPI.updateDetailInventory(data!.id, param);
            if (resApi.Status) {
                initData();
                res.status = true;
                res.message = resApi.Message;
            } else {
                res.message = resApi.Message;
            }
        }
        return res;
    }

    const onSaveData = async (): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }
        if (data?.step === INVENTORY_STATUS.STATUS_NEW) {
            let resSub = await onSaveDataStep1("isDraft");
            return resSub;
        }
        if (data?.step === INVENTORY_STATUS.STATUS_IN_PROGRESS) {
            let resSub = await onSaveDataStep2("isDraft");
            return resSub;
        }
        return res;
    }

    const onCancelBill = async (): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }
        if (data!.id) {
            let param = {
                reason_type: converrtDataRefToReasonType(data.referece_type, data.option_type),
                status: INVENTORY_STATUS.STATUS_CANCELED
            }

            let resApi = await WarehouseAPI.updateDetailInventory(data!.id, param);
            if (resApi.Status) {
                res.status = true;
                res.message = resApi.Message;
            } else {
                res.message = resApi.Message;
            }
        }
        return res;
    }

    const openDetailImport = () => {
        runInAction(() => {
            initData();
        })
    }

    const onCallback = async (result: boolean) => {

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

            let resApi = await WarehouseAPI.uploadDocumentsInventoryChecking(dataDetail.id, formdata);
            if (resApi.Status) {
                let detail = await getDetailInventory(dataDetail.id);
                if (detail) {
                    data.documents = detail.documents;
                }
                data.file_documents = [];
                res.status = true;
                res.message = resApi.Message;
                return res;
            }
            res.message = resApi.Message;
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
            let resApi = await WarehouseAPI.updateNameDocumentsInventoryChecking(dataDetail.id, data!.edit_document!.id, param);
            if (resApi.Status) {
                initData()
                res.status = true;
                res.message = resApi.Message;
                return res;
            }
            res.message = resApi.Message;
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
            let resApi = await WarehouseAPI.deleteFileDocumentsInventoryChecking(dataDetail.id, param);
            if (resApi.Status) {
                initData()
                res.status = true;
                res.message = resApi.Message;
                return res;
            }
            res.message = resApi.Message;
            return res;
        }
        return res;
    }

    useEffect(() => {
        if (isCreateOrUpdate && !itemUpdate) {
            onCreateInventory()
        }
        if (isCreateOrUpdate && itemUpdate) {
            data.id = itemUpdate.id
            openDetailImport()
        }
    }, [isCreateOrUpdate, itemUpdate])

    return {
        data: data,
        openDetailImport: openDetailImport,
        initData: initData,
        uploadDocuments,
        editNameDocument,
        deleteFileDocument,
        onSaveData: onSaveData,
        onSubmitStep: onSubmitStep,
        onCancelBill: onCancelBill,
        onCallback: onCallback,
        onClear: onClear
    }
}






