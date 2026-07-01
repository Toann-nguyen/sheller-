import moment from "moment";
import { useState } from "react";
import { CreateImprotWarehouseModel, ExportWarehouseModelExtend, IMPORT_TYPE, IQuantityCompound, OrderImportwahouseWidthSaleProduct, OrderWarehouseModelExtend, PackageImportExtend, PackageWarehouseModelExtend, PackingWarehouseModelExtend, ProductImportExtends, WarehouseAPI } from "../../../based/servers";
import { INVENTORY_IMPORT_STATUS, ImportWarehouseModel, IngredientProductModel, REFERENCE_RETURN_TYPE, TRANSFER_TYPE, WAREHOUSE_PACKING_TYPE } from "../../../models";
import { useCoreStores } from "../../../stores";

export const useCreateImportHooks = (data: CreateImprotWarehouseModel) => {
    const [dataDetail, setDataDetail] = useState<ImportWarehouseModel>()
    const { sessionStore } = useCoreStores();
    const getDetailImport = async (id) => {
        let res = await WarehouseAPI.getDetailInventoryImportLists(id);
        if (res.Status) {
            return res.Data.data;
        }
        return undefined;
    }
    const initData = async (result?: any) => {
        try {
            let resDetail: any;
            if (result) {
                resDetail = result;
            }
            else
                resDetail = await getDetailImport(data.id)
            if (resDetail) {
                setDataDetail(resDetail);
                data.id = resDetail.id;
                data.step = resDetail.status === INVENTORY_IMPORT_STATUS.STATUS_DRAFT ? INVENTORY_IMPORT_STATUS.STATUS_NEW : resDetail.status;
                data.code = resDetail.code;
                data.deliver_man = resDetail.deliver_man;
                data.created_by = resDetail.created_by;
                data.documents = resDetail.documents;
                data.warehouse = resDetail.warehouse;
                data.storekeeper = resDetail.storekeeper;
                if (!resDetail.storekeeper?.id) {
                    data.storekeeper = {
                        id: sessionStore.warehouse_working.managed_by.id,
                        fullname: sessionStore.warehouse_working.managed_by.fullname
                    }
                }
                data.importer = resDetail.created_by;
                data.imported_at = resDetail?.import_at;
                if (!resDetail?.import_at) {
                    data.imported_at = moment().format("YYYY-MM-DD HH:mm:ss")
                }
                data.created_at = resDetail?.created_at;
                data.type = resDetail.reason_type;
                data.vendor = resDetail.vendor;
                if (Array.isArray(resDetail.reference_type)) {
                    data.reference_type = resDetail?.reference_type?.filter(x => x !== null);
                } else {
                    data.reference_type = resDetail?.reference_type ? [resDetail.reference_type] : []
                }
                data.transfer_type = resDetail.transfer_type
                data.return_object_type = resDetail.returning_obj_type;
                data.reference_return_type = resDetail.returning_reference_type;
                data.return_by_shipping_vendor_id = resDetail.return_by_shipping_vendor_info;
                data.return_by_shipping_vendor_info = resDetail.return_by_shipping_vendor_info;
                data.return_by_user_id = resDetail.return_by_user_id;
                data.return_by_user_info = resDetail.return_by_user_info;
                data.return_by_customer_id = resDetail.return_by_customer_id;
                data.return_by_customer_info = resDetail.return_by_customer_info;
    
                if (data.type === IMPORT_TYPE.IMPORT_PACK && resDetail.packing_list_info && resDetail.packing_list_info.length > 0) {
                    data.packing_reason_type = resDetail.packing_list_info[0].reason_type
                }
    
                if (data.type === IMPORT_TYPE.IMPORT_PERIODICAL) {
                    data.purchase_order_lists = [];
                    data.delivery_receive_location_type = resDetail.delivery_receive_location_type;
                    data.delivery_receive_location = resDetail.delivery_receive_location;
                    data.vendor = resDetail?.vendor_info;
                    let newItemArray: ProductImportExtends[] = []
                    if (resDetail.products && resDetail.products.length > 0) {
                        newItemArray = resDetail.products.map(obj => {
                            let newProduct = new ProductImportExtends()
                            newProduct.id_update = obj.id;
                            newProduct.id = obj.product_id;
                            newProduct.sku = obj.sku;
                            newProduct.name = obj.name;
                            newProduct.quality = obj.quality;
                            newProduct.barcode = obj.barcode;
                            newProduct.image_ids = obj.image_ids;
                            newProduct.counting_units = obj.counting_units;
                            newProduct.purchase_order_list_id = obj.purchase_order_list_id;
                            newProduct.taxes = obj.taxes
                            if (Boolean(obj.expected_qty)) {
                                newProduct.expected_quantity = obj.expected_qty.map(el => {
                                    let newExpectedQty = new IQuantityCompound();
                                    newExpectedQty.unit = { id: el.counting_unit_id, name: el.counting_unit_name };
                                    newExpectedQty.quantity = Number(el.qty);
                                    newExpectedQty.price = Number(el.price);
                                    return newExpectedQty
                                });
                                newProduct.real_quanity = obj.expected_qty.map(el => {
                                    let newExpectedQty = new IQuantityCompound();
                                    newExpectedQty.unit = { id: el.counting_unit_id, name: el.counting_unit_name };
                                    newExpectedQty.quantity = Number(el.qty);
                                    newExpectedQty.price = Number(el.price);
                                    return newExpectedQty
                                });
                            }
                            if (Boolean(obj.real_qty_imported)) {
                                newProduct.real_quanity = obj.real_qty_imported.map(el => {
                                    let newRealQty = new IQuantityCompound()
                                    newRealQty.unit = { id: el.counting_unit_id, name: el.counting_unit_name };
                                    newRealQty.quantity = Number(el.qty);
                                    newRealQty.price = Number(el.price);
                                    return newRealQty
                                });
                            }
                            return newProduct
                        })
                    }
                    if (resDetail.linked_purchase_order_lists && resDetail?.linked_purchase_order_lists?.length > 0) {
                        data.purchase_order_lists = resDetail.linked_purchase_order_lists.map(bill => {
                            let item = new OrderWarehouseModelExtend()
                            item.code = bill.code
                            item.created_at = bill.created_at
                            item.id = bill.id
                            item.products = newItemArray.filter(el => el.purchase_order_list_id == bill.id)
                            return item
                        })
                    }
                    let productOther = newItemArray.filter(el => el.purchase_order_list_id == null)
                    if (productOther.length > 0) {
                        let newOrderOther = new OrderWarehouseModelExtend();
                        newOrderOther.type_temp = "other"
                        newOrderOther.products = productOther
                        data.purchase_order_lists.push(newOrderOther)
                    }
                }
    
                if (data.type === IMPORT_TYPE.TRANSITION && data.transfer_type == TRANSFER_TYPE.PRODUCT) {
                    data.export_list = [];
                    let newItemArray: ProductImportExtends[] = []
                    if (resDetail.products && resDetail.products.length > 0) {
                        newItemArray = resDetail.products.map((obj) => {
                            let p = new ProductImportExtends();
                            p.id_update = obj.id;
                            p.id = obj.product_id;
                            p.export_list_id = obj.export_list_id
                            p.product_id = obj.product_id;
                            p.sku = obj.sku;
                            p.name = obj.name;
                            p.quality = obj.quality;
                            p.image_ids = obj.image_ids;
                            p.barcode = obj.barcode;
                            p.counting_units = obj.counting_units;
                            if (Boolean(obj.expected_qty)) {
                                p.expected_quantity = obj.expected_qty.map(el => {
                                    let newExpectedQty = new IQuantityCompound();
                                    newExpectedQty.unit = { id: el.counting_unit_id, name: el.counting_unit_name };
                                    newExpectedQty.quantity = el.qty;
                                    return newExpectedQty
                                });
                                p.real_quanity = obj.expected_qty.map(el => {
                                    let newExpectedQty = new IQuantityCompound();
                                    newExpectedQty.unit = { id: el.counting_unit_id, name: el.counting_unit_name };
                                    newExpectedQty.quantity = el.qty;
                                    return newExpectedQty
                                });
                            }
                            if (Boolean(obj.real_qty_imported)) {
                                p.real_quanity = obj.real_qty_imported.map(el => {
                                    let newRealQty = new IQuantityCompound()
                                    newRealQty.unit = { id: el.counting_unit_id, name: el.counting_unit_name };
                                    newRealQty.quantity = el.qty;
                                    return newRealQty
                                });
                            }
                            return p
                        })
                    }
    
                    if (resDetail.export_list_info && resDetail?.export_list_info?.length > 0) {
                        data.export_list = resDetail.export_list_info.map(bill => {
                            let item = new ExportWarehouseModelExtend()
                            item.code = bill.code
                            item.created_at = bill.created_at
                            item.id = bill.id
                            item.products = newItemArray.filter(el => el.export_list_id == bill.id)
                            return item
                        })
                    }
                    let productOther = newItemArray.filter(el => el.export_list_id == null)
                    if (productOther.length > 0) {
                        let newOrderOther = new ExportWarehouseModelExtend();
                        newOrderOther.type_temp = "other"
                        newOrderOther.products = productOther
                        data?.export_list?.push(newOrderOther)
                    }
                }
    
                if (data.type === IMPORT_TYPE.TRANSITION && data.transfer_type == TRANSFER_TYPE.PACKAGE) {
                    data.export_list = [];
                    let newItemArray: PackageImportExtend[] = []
                    if (resDetail.products && resDetail.products.length > 0) {
                        newItemArray = resDetail.products.map((obj) => {
                            let p = new PackageImportExtend();
                            p.id_update = obj.id
                            p.package_id = obj.package_id
                            p.id = obj.package_id
                            p.code = obj.code
                            p.export_list_id = obj.export_list_id
                            p.order_id = obj.order_id
                            p.order_info = obj.order_info
                            p.quality = obj.quality
                            p.material_id = obj.package_info.material?.id
                            p.material_name = obj.package_info.material?.name
                            p.specification_id = obj.package_info.specification?.id
                            p.specification_name = obj.package_info.specification?.name
                            p.template_id = obj.package_info.template?.id
                            p.template_name = obj.package_info.template?.name
                            p.warehouse = obj.package_info?.warehouse
                            p.long = obj.package_info.long
                            p.width = obj.package_info.width
                            p.height = obj.package_info.height
                            p.weight = obj.package_info.weight
                            p.products = obj.package_info.products
                            return p
                        })
                    }
    
                    if (resDetail.export_list_info && resDetail?.export_list_info?.length > 0) {
                        data.export_list = resDetail.export_list_info.map(bill => {
                            let item = new ExportWarehouseModelExtend()
                            item.code = bill.code
                            item.created_at = bill.created_at
                            item.id = bill.id
                            item.packages = newItemArray.filter(el => el.export_list_id == bill.id)
                            return item
                        })
                    }
                    let productOther = newItemArray.filter(el => el.export_list_id == null)
                    if (productOther.length > 0) {
                        let newOrderOther = new ExportWarehouseModelExtend();
                        newOrderOther.type_temp = "other"
                        newOrderOther.packages = productOther
                        data?.export_list?.push(newOrderOther)
                    }
                }
    
                if (data.type === IMPORT_TYPE.IMPORT_PACK && data.packing_reason_type === WAREHOUSE_PACKING_TYPE.ORDER) {
                    data.packing_bill_list = []
                    let newItemArray: PackageImportExtend[] = []
                    if (resDetail.products && resDetail.products.length > 0) {
                        newItemArray = resDetail.products.map((obj) => {
                            let p = new PackageImportExtend();
                            p.id_update = obj.id
                            p.package_id = obj.package_id
                            p.id = obj.package_id
                            p.code = obj.code
                            p.packing_list_id = obj.packing_list_id
                            p.material_id = obj.package_info.material?.id
                            p.material_name = obj.package_info.material?.name
                            p.specification_id = obj.package_info.specification?.id
                            p.specification_name = obj.package_info.specification?.name
                            p.template_id = obj.package_info.template?.id
                            p.template_name = obj.package_info.template?.name
                            p.warehouse = obj.package_info?.warehouse
                            p.order_id = obj.order_id
                            p.order_info = obj.order_info
                            p.quality = obj.quality
                            p.long = obj.package_info.long
                            p.width = obj.package_info.width
                            p.height = obj.package_info.height
                            p.weight = obj.package_info.weight
                            p.products = obj.package_info.products
                            return p
                        })
                    }
    
                    if (resDetail.packing_list_info && resDetail?.packing_list_info?.length > 0) {
                        data.packing_bill_list = resDetail.packing_list_info.map(bill => {
                            let item = new PackingWarehouseModelExtend()
                            item.code = bill.code
                            item.created_at = bill.created_at
                            item.id = bill.id
                            item.reason_type = bill.reason_type
                            item.packages = newItemArray.filter(el => el.packing_list_id == bill.id)
                            return item
                        })
                    }
                }
    
                if (data.type === IMPORT_TYPE.IMPORT_PACK && (data.packing_reason_type === WAREHOUSE_PACKING_TYPE.COMBO || data.packing_reason_type === WAREHOUSE_PACKING_TYPE.NEW_PRODUCT)) {
                    data.packing_bill_list = [];
                    let newItemArray: ProductImportExtends[] = []
                    if (resDetail.products && resDetail.products.length > 0) {
                        newItemArray = resDetail.products.map((obj) => {
                            let p = new ProductImportExtends();
                            p.id_update = obj.id;
                            p.id = obj.product_id;
                            p.product_id = obj.product_id;
                            p.packing_list_id = obj.packing_list_id
                            p.sku = obj.sku;
                            p.name = obj.name;
                            p.quality = obj.quality;
                            p.barcode = obj.barcode;
                            p.image_ids = obj.image_ids;
                            p.counting_units = obj.counting_units;
                            if (Boolean(obj.expected_qty)) {
                                p.expected_quantity = obj.expected_qty.map(el => {
                                    let newExpectedQty = new IQuantityCompound();
                                    newExpectedQty.unit = { id: el.counting_unit_id, name: el.counting_unit_name };
                                    newExpectedQty.quantity = el.qty;
                                    return newExpectedQty
                                });
                                p.real_quanity = obj.expected_qty.map(el => {
                                    let newExpectedQty = new IQuantityCompound();
                                    newExpectedQty.unit = { id: el.counting_unit_id, name: el.counting_unit_name };
                                    newExpectedQty.quantity = el.qty;
                                    return newExpectedQty
                                });
                            }
                            if (Boolean(obj.real_qty_imported)) {
                                p.real_quanity = obj.real_qty_imported.map(el => {
                                    let newRealQty = new IQuantityCompound()
                                    newRealQty.unit = { id: el.counting_unit_id, name: el.counting_unit_name };
                                    newRealQty.quantity = el.qty;
                                    return newRealQty
                                });
                            }
                            return p
                        })
                    }
    
                    if (resDetail.packing_list_info && resDetail?.packing_list_info?.length > 0) {
                        data.packing_bill_list = resDetail.packing_list_info.map(bill => {
                            let item = new PackingWarehouseModelExtend()
                            item.code = bill.code
                            item.created_at = bill.created_at
                            item.id = bill.id
                            item.reason_type = bill.reason_type
                            item.products = newItemArray.filter(el => el.packing_list_id == bill.id)
                            return item
                        })
                    }
                }
    
                if (data.type === IMPORT_TYPE.IMPORT_ROLLBACK && data.reference_return_type === REFERENCE_RETURN_TYPE.REFERENCE_TYPE_ORDER) {
                    data.order_list = [];
                    let newItemArray: ProductImportExtends[] = []
                    if (resDetail.products && resDetail.products.length > 0) {
                        newItemArray = resDetail.products.map((obj) => {
                            let p = new ProductImportExtends();
                            p.id_update = obj.id;
                            p.id = obj.product_id;
                            p.order_id = obj.order_id
                            p.product_id = obj.product_id;
                            p.transport_code = obj.transport_code;
                            p.sku = obj.sku;
                            p.name = obj.name;
                            p.quality = obj.quality;
                            p.image_ids = obj.image_ids
                            p.barcode = obj.barcode;
                            p.counting_units = obj.counting_units;
                            if (Boolean(obj.expected_qty)) {
                                p.expected_quantity = obj.expected_qty.map(el => {
                                    let newExpectedQty = new IQuantityCompound();
                                    newExpectedQty.unit = { id: el.counting_unit_id, name: el.counting_unit_name };
                                    newExpectedQty.quantity = el.qty;
                                    return newExpectedQty
                                });
                                p.real_quanity = obj.expected_qty.map(el => {
                                    let newExpectedQty = new IQuantityCompound();
                                    newExpectedQty.unit = { id: el.counting_unit_id, name: el.counting_unit_name };
                                    newExpectedQty.quantity = el.qty;
                                    return newExpectedQty
                                });
                            }
                            if (Boolean(obj.real_qty_imported)) {
                                p.real_quanity = obj.real_qty_imported.map(el => {
                                    let newRealQty = new IQuantityCompound()
                                    newRealQty.unit = { id: el.counting_unit_id, name: el.counting_unit_name };
                                    newRealQty.quantity = el.qty;
                                    return newRealQty
                                });
                            }
                            return p
                        })
                    }
                    if (resDetail.returning_order_info && resDetail?.returning_order_info?.length > 0) {
                        data.order_list = resDetail.returning_order_info.map(bill => {
                            let item = new OrderImportwahouseWidthSaleProduct()
                            item.code = bill.code
                            item.created_at = bill.created_at
                            item.id = bill.id
                            item.buyer_address = bill.buyer_address
                            item.buyer_name = bill.buyer_name
                            item.shipping_address = bill.shipping_address
                            item.products = bill.product
                            item.rollback_item_refund = JSON.parse(JSON.stringify(bill))
                            return item
                        })
                        data.order_list = data.order_list?.map(bill => {
                            bill.products = newItemArray.filter(el => el.order_id == bill.id)
                            bill.products.forEach(el => {
                                bill.rollback_item_refund?.products.forEach(item => {
                                    if (item.sku == el.sku) {
                                        el.return_quantity_items = item.return_quantity_items
                                    }
                                })
                            })
                            return bill
                        })
                    }
                }
    
    
                if (data.type === IMPORT_TYPE.IMPORT_ROLLBACK && data.reference_return_type === REFERENCE_RETURN_TYPE.REFERENCE_TYPE_EXPORT_BILL && data.transfer_type == TRANSFER_TYPE.PRODUCT) {
                    data.rollback_ref_export_list = []
                    let newItemArray: ProductImportExtends[] = []
                    if (resDetail.products && resDetail.products.length > 0) {
                        newItemArray = resDetail.products.map((obj) => {
                            let p = new ProductImportExtends();
                            p.id_update = obj.id;
                            p.id = obj.product_id;
                            p.export_list_id = obj.export_list_id
                            p.product_id = obj.product_id;
                            p.sku = obj.sku;
                            p.name = obj.name;
                            p.image_ids = obj.image_ids;
                            p.quality = obj.quality;
                            p.barcode = obj.barcode;
                            p.counting_units = obj.counting_units;
                            if (Boolean(obj.expected_qty)) {
                                p.expected_quantity = obj.expected_qty.map(el => {
                                    let newExpectedQty = new IQuantityCompound();
                                    newExpectedQty.unit = { id: el.counting_unit_id, name: el.counting_unit_name };
                                    newExpectedQty.quantity = el.qty;
                                    return newExpectedQty
                                });
                                p.real_quanity = obj.expected_qty.map(el => {
                                    let newExpectedQty = new IQuantityCompound();
                                    newExpectedQty.unit = { id: el.counting_unit_id, name: el.counting_unit_name };
                                    newExpectedQty.quantity = el.qty;
                                    return newExpectedQty
                                });
                            }
                            if (Boolean(obj.real_qty_imported)) {
                                p.real_quanity = obj.real_qty_imported.map(el => {
                                    let newRealQty = new IQuantityCompound()
                                    newRealQty.unit = { id: el.counting_unit_id, name: el.counting_unit_name };
                                    newRealQty.quantity = el.qty;
                                    return newRealQty
                                });
                            }
                            return p
                        })
                    }
                    if (resDetail.export_list_info && resDetail?.export_list_info?.length > 0) {
                        data.rollback_ref_export_list = resDetail.export_list_info.map(bill => {
                            let item = new ExportWarehouseModelExtend()
                            item.code = bill.code
                            item.created_at = bill.created_at
                            item.id = bill.id
                            item.products = bill.products
                            item.rollback_item_refund = JSON.parse(JSON.stringify(bill))
                            return item
                        })
                        data.rollback_ref_export_list = data.rollback_ref_export_list?.map(bill => {
                            bill.products = newItemArray.filter(el => el.export_list_id == bill.id)
                            bill.products.forEach(el => {
                                bill.rollback_item_refund?.products.forEach(item => {
                                    if (item.sku == el.sku) {
                                        el.return_quantity_items = item.return_quantity_items
                                    }
                                })
                            })
                            return bill
                        })
                    }
                }
    
                if (data.type === IMPORT_TYPE.IMPORT_ROLLBACK && data.reference_return_type === REFERENCE_RETURN_TYPE.REFERENCE_TYPE_EXPORT_BILL && data.transfer_type == TRANSFER_TYPE.PACKAGE) {
                    data.rollback_ref_export_list = []
                    let newItemArray: PackageImportExtend[] = []
                    if (resDetail.products && resDetail.products.length > 0) {
                        newItemArray = resDetail.products.map((obj) => {
                            let p = new PackageImportExtend();
                            p.id_update = obj.id
                            p.package_id = obj.package_id
                            p.id = obj.package_id
                            p.code = obj.code
                            p.export_list_id = obj.export_list_id
                            p.order_id = obj.order_id
                            p.order_info = obj.order_info
                            p.quality = obj.quality
                            p.material_id = obj.package_info.material?.id
                            p.material_name = obj.package_info.material?.name
                            p.specification_id = obj.package_info.specification?.id
                            p.specification_name = obj.package_info.specification?.name
                            p.template_id = obj.package_info.template?.id
                            p.template_name = obj.package_info.template?.name
                            p.warehouse = obj.package_info?.warehouse
                            p.long = obj.package_info.long
                            p.width = obj.package_info.width
                            p.height = obj.package_info.height
                            p.weight = obj.package_info.weight
                            p.products = obj.package_info.products
                            return p
                        })
                    }
                    if (resDetail.export_list_info && resDetail?.export_list_info?.length > 0) {
                        data.rollback_ref_export_list = resDetail.export_list_info.map(bill => {
                            let item = new ExportWarehouseModelExtend()
                            item.code = bill.code
                            item.created_at = bill.created_at
                            item.id = bill.id
                            item.packages = bill.packages
                            item.rollback_item_refund = JSON.parse(JSON.stringify(bill))
                            return item
                        })
                        data.rollback_ref_export_list = data.rollback_ref_export_list?.map(bill => {
                            bill.packages = newItemArray.filter(el => el.export_list_id == bill.id)
                            return bill
                        })
                    }
                }
    
                if (data.type === IMPORT_TYPE.IMPORT_ROLLBACK && data.reference_return_type === REFERENCE_RETURN_TYPE.REFERENCE_TYPE_PACKAGE) {
                    console.log("run here", data.type, data.reference_return_type)
                    let newItemArray: (ProductImportExtends & IngredientProductModel)[] = []
                    if (resDetail.products && resDetail.products.length > 0) {
                        newItemArray = resDetail.products.map((obj) => {
                            let p = new ProductImportExtends();
                            p.id_update = obj.id;
                            p.id = obj.product_id;
                            p.package_id = obj.package_id
                            p.product_id = obj.product_id;
                            p.image_ids = obj.image_ids;
                            p.transport_code = obj.transport_code;
                            p.sku = obj.sku;
                            p.name = obj.name;
                            p.quality = obj.quality;
                            p.barcode = obj.barcode;
                            p.counting_units = obj.counting_units;
                            if (Boolean(obj.expected_qty)) {
                                p.expected_quantity = obj.expected_qty.map(el => {
                                    let newExpectedQty = new IQuantityCompound();
                                    newExpectedQty.unit = { id: el.counting_unit_id, name: el.counting_unit_name };
                                    newExpectedQty.quantity = el.qty;
                                    return newExpectedQty
                                });
                                p.real_quanity = obj.expected_qty.map(el => {
                                    let newExpectedQty = new IQuantityCompound();
                                    newExpectedQty.unit = { id: el.counting_unit_id, name: el.counting_unit_name };
                                    newExpectedQty.quantity = el.qty;
                                    return newExpectedQty
                                });
                            }
                            if (Boolean(obj.real_qty_imported)) {
                                p.real_quanity = obj.real_qty_imported.map(el => {
                                    let newRealQty = new IQuantityCompound()
                                    newRealQty.unit = { id: el.counting_unit_id, name: el.counting_unit_name };
                                    newRealQty.quantity = el.qty;
                                    return newRealQty
                                });
                            }
                            return p
                        })
                    }
                    if (resDetail.returning_package_info && resDetail?.returning_package_info?.length > 0) {
                        data.package_list = resDetail.returning_package_info.map(bill => {
                            let item = new PackageWarehouseModelExtend()
                            item.package_code = bill.code
                            item.created_at = bill.created_at
                            item.id = bill.id
                            item.package_id = bill.id
                            item.order_info = bill.order_info
                            item.transport_code = bill.transport_code
                            item.shipping_address = bill.shipping_address
                            item.rollback_item_refund = JSON.parse(JSON.stringify(bill))
                            return item
                        })
                        data.package_list = data.package_list?.map(bill => {
                            bill.products = newItemArray.filter(el => el.package_id == bill.package_id)
                            bill.products.forEach(el => {
                                bill.rollback_item_refund?.products.forEach(item => {
                                    if (item.sku == el.sku) {
                                        el.return_quantity_items = item.return_quantity_items
                                    }
                                })
                            })
                            return bill
                        })
                    }
                }
    
                if (data.type === IMPORT_TYPE.IMPORT_ROLLBACK && data.reference_return_type === REFERENCE_RETURN_TYPE.REFERENCE_TYPE_TRANSPORT_CODE) {
                    let newItemArray: (ProductImportExtends & IngredientProductModel)[] = []
                    if (resDetail.products && resDetail.products.length > 0) {
                        newItemArray = resDetail.products.map((obj) => {
                            let p = new ProductImportExtends();
                            p.id_update = obj.id;
                            p.id = obj.product_id;
                            p.package_id = obj.package_id
                            p.product_id = obj.product_id;
                            p.image_ids = obj.image_ids;
                            p.transport_code = obj.transport_code;
                            p.sku = obj.sku;
                            p.name = obj.name;
                            p.quality = obj.quality;
                            p.barcode = obj.barcode;
                            p.counting_units = obj.counting_units;
                            if (Boolean(obj.expected_qty)) {
                                p.expected_quantity = obj.expected_qty.map(el => {
                                    let newExpectedQty = new IQuantityCompound();
                                    newExpectedQty.unit = { id: el.counting_unit_id, name: el.counting_unit_name };
                                    newExpectedQty.quantity = el.qty;
                                    return newExpectedQty
                                });
                                p.real_quanity = obj.expected_qty.map(el => {
                                    let newExpectedQty = new IQuantityCompound();
                                    newExpectedQty.unit = { id: el.counting_unit_id, name: el.counting_unit_name };
                                    newExpectedQty.quantity = el.qty;
                                    return newExpectedQty
                                });
                            }
                            if (Boolean(obj.real_qty_imported)) {
                                p.real_quanity = obj.real_qty_imported.map(el => {
                                    let newRealQty = new IQuantityCompound()
                                    newRealQty.unit = { id: el.counting_unit_id, name: el.counting_unit_name };
                                    newRealQty.quantity = el.qty;
                                    return newRealQty
                                });
                            }
                            return p
                        })
                    }
                    if (resDetail.returning_transport_codes_info && resDetail?.returning_transport_codes_info?.length > 0) {
                        data.tramsport_code_list = resDetail.returning_transport_codes_info.map(bill => {
                            let item = new PackageWarehouseModelExtend()
                            item.package_code = bill.code
                            item.created_at = bill.created_at
                            item.id = bill.id
                            item.transport_id = bill.id
                            item.package_id = bill.package_id
                            item.order_info = bill.order_info
                            item.transport_code = bill.transport_code
                            item.shipping_address = bill.shipping_address
                            item.rollback_item_refund = JSON.parse(JSON.stringify(bill))
                            return item
                        })
                        data.tramsport_code_list = data.tramsport_code_list?.map(bill => {
                            bill.products = newItemArray.filter(el => el.package_id == bill.package_id)
                            bill.products.forEach(el => {
                                bill.rollback_item_refund?.products.forEach(item => {
                                    if (item.sku == el.sku) {
                                        el.return_quantity_items = item.return_quantity_items
                                    }
                                })
                            })
                            return bill
                        })
                    }
                }
            }
    
        } catch (error) {
            console.log (error, "error")
        }

    }
    return {
        initData,
        dataDetail,
        setDataDetail
    }
}