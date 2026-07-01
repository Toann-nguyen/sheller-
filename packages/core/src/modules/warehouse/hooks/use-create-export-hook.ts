import moment from "moment";
import { useState } from "react";
import { CreateExportWarehouseModel, EXPORT_TYPE, EXPORT_TYPE_OPTION, ExportOrderExtends, ExtenSaleOrderItem, IQuantityCreateOrder, IQuantityExportCompound, PackageExport, ProductAPI, ProductExportExtends, WarehouseAPI, WarehouseExportPackingExtend, WarehouseResquestPackingExtend, WarehouseTransferModelExtend } from "../../../based/servers";
import { ExportWarehouseModel, INVENTORY_EXPORT_STATUS, REASON_EXPORT_TYPE, REFERENCE_SUBTAB, REFERENCE_TYPE } from "../../../models";
import { useCoreStores } from "../../../stores";
import { useManagementExportWarehousesContext } from "../contexts";

export const useCreateExportHook = (data: CreateExportWarehouseModel) => {
    const { itemUpdate } = useManagementExportWarehousesContext()
    const [dataDetail, setDataDetail] = useState<ExportWarehouseModel>()
    const { sessionStore } = useCoreStores();
    const getDetailExport = async (id) => {
        let res = await WarehouseAPI.getDetailInventoryExportLists(id);
        if (res.Status) {
            return res.Data.data;
        }
        return undefined;
    }
    const initData = async (result?: any) => {
        try {
            let resDetail = result;
            if (!result)
                resDetail = await getDetailExport(data.id)
            if (resDetail) {
                setDataDetail(resDetail);
                data.id = resDetail.id;
                data.step = resDetail.status === INVENTORY_EXPORT_STATUS.STATUS_DRAFT ? INVENTORY_EXPORT_STATUS.STATUS_NEW : resDetail.status;
                data.code = resDetail.code;
                data.documents = resDetail.documents;
                data.warehouse = resDetail.warehouse;
                data.storekeeper = resDetail.storekeeper;
                if (!resDetail.storekeeper.id) {
                    data.storekeeper = {
                        id: sessionStore.warehouse_working.managed_by.id,
                        fullname: sessionStore.warehouse_working.managed_by.fullname
                    }
                }
                data.created_by = resDetail.created_by;
                data.export_by = resDetail.export_by;
                data.created_at = resDetail?.created_at;
                data.export_at = resDetail?.export_at;
                if (!resDetail?.export_at) {
                    data.export_at = moment().format("YYYY-MM-DD HH:mm:ss")
                }
                data.attachments = resDetail.attachments;
                data.reference_type = resDetail?.reference_type || [];
                data.reference_subtab = resDetail?.reference_subtab;
                data.shipping_type = resDetail?.shipping_type;
    
                if (resDetail?.reason_type === REASON_EXPORT_TYPE.REASON_TYPE_CUSTOMER) {
                    data.type = EXPORT_TYPE.CUSTOMER;
                    data.option_type = EXPORT_TYPE_OPTION.CUSTOMER;
                }
                if (resDetail?.reason_type === REASON_EXPORT_TYPE.REASON_TYPE_SHIP_VENDOR) {
                    data.type = EXPORT_TYPE.CUSTOMER;
                    data.option_type = EXPORT_TYPE_OPTION.SHIPPING;
                }
                if (resDetail?.reason_type === REASON_EXPORT_TYPE.REASON_TYPE_STOCK_TRANSFER) {
                    data.type = EXPORT_TYPE.TRANSITION;
                }
                if (resDetail?.reason_type === REASON_EXPORT_TYPE.REASON_TYPE_PACKING) {
                    data.type = EXPORT_TYPE.PACKING;
                }
                if (resDetail?.reason_type === REASON_EXPORT_TYPE.REASON_TYPE_OTHER) {
                    data.type = EXPORT_TYPE.OTHER;
                }
                if (resDetail?.reason_type === REASON_EXPORT_TYPE.REASON_TYPE_ERROR_PROCESSING) {
                    data.type = EXPORT_TYPE.FIX_OTHER;
                }
    
                if (data.type === EXPORT_TYPE.CUSTOMER && data.option_type === EXPORT_TYPE_OPTION.CUSTOMER) {
                    data.orders_selected = []
                    data.orders = [];
                    data.customer = resDetail?.customer_info
                    let newOrderArrays: ExtenSaleOrderItem[] = []
                    if (resDetail.items && resDetail.items.length > 0) {
                        newOrderArrays = resDetail?.items?.map(saleItem => {
                            let newSaleItem = new ExtenSaleOrderItem();
                            newSaleItem.barcode = saleItem.barcode;
                            newSaleItem.discount = saleItem.discount;
                            newSaleItem.counting_units = saleItem.counting_units;
                            newSaleItem.id_update = saleItem.id;
                            newSaleItem.sku = saleItem.sku;
                            newSaleItem.image_ids = saleItem.image_ids;
                            newSaleItem.name = saleItem.name;
                            newSaleItem.order_id = saleItem.order_id;
                            newSaleItem.product_id = saleItem.product_id;
                            newSaleItem.quality_export = saleItem.quality;
                            newSaleItem.taxes = saleItem.taxes;
                            newSaleItem.quantity = saleItem.expected_qty.map(el => {
                                let newExpectQuanty = new IQuantityCreateOrder()
                                newExpectQuanty.counting_unit_id = el.counting_unit_id;
                                newExpectQuanty.counting_unit_name = el.counting_unit_name;
                                newExpectQuanty.real_price = el.price;
                                newExpectQuanty.qty_ordered = el.qty;
                                return newExpectQuanty
                            });
                            if (saleItem.real_qty_exported) {
                                newSaleItem.real_qty_export = saleItem.real_qty_exported && saleItem.real_qty_exported.map(el => {
                                    let newRealQty = new IQuantityExportCompound()
                                    newRealQty.unit = { id: el.counting_unit_id, name: el.counting_unit_name };
                                    newRealQty.quantity = el.qty;
                                    newRealQty.price = el.price;
                                    return newRealQty
                                });
                            }
                            if (!saleItem.real_qty_exported) {
                                newSaleItem.real_qty_export = saleItem.expected_qty && saleItem.expected_qty.map(el => {
                                    let newRealQty = new IQuantityExportCompound()
                                    newRealQty.unit = { id: el.counting_unit_id, name: el.counting_unit_name };
                                    newRealQty.quantity = el.qty;
                                    newRealQty.price = el.price;
                                    return newRealQty
                                });
                            }
                            return newSaleItem
                        })
                    }
                    if (resDetail.order_info && resDetail.order_info.length > 0) {
                        data.orders_selected = resDetail.order_info.map(order => {
                            let item = new ExportOrderExtends()
                            item.code = order.code
                            item.created_at = order.created_at
                            item.discount_amount = order.discount_amount
                            item.grand_total = order.grand_total
                            item.id = order.id
                            item.tax_total = order.tax_total
                            item.created_by_id = order.created_by_id
                            item.created_by_name = order.created_by_name
                            item.status = order.status
                            // item.taxes = order.taxes
                            item.value_total = order.value_total
                            item.sales_order_items = newOrderArrays.filter(el => el.order_id === order.id)
    
                            return item
                        })
                    }
                }
    
                if (data.type === EXPORT_TYPE.CUSTOMER && data.option_type === EXPORT_TYPE_OPTION.SHIPPING) {
                    data.packages = []
                    data.ship_by_user_id = resDetail.ship_by_user_id;
                    data.ship_by_user_info = resDetail.ship_by_user_info;
                    data.shipping_fee = Number(resDetail.shipping_fee);
                    data.ship_by_vendor_id = resDetail.ship_by_vendor_id;
                    data.ship_by_vendor_info = resDetail.ship_by_vendor_info;
                    if (resDetail.items && resDetail.items.length > 0) {
                        data.packages = resDetail.items.map(item => {
                            let newPackage = { ...new PackageExport(), ...item.package_info };
                            newPackage.id_update = item.id;
                            newPackage.package_code = item.code
                            newPackage.package_id = item.package_id
                            newPackage.quality = item.quality
                            return newPackage
                        })
                    }
                }
    
                if (data.type === EXPORT_TYPE.PACKING && data.reference_type.includes(REFERENCE_TYPE.REFERENCE_TYPE_ORDER)) {
                    data.orders_selected = []
                    data.packing_by_id = resDetail.packing_by_id;
                    data.packing_by = { id: resDetail.packing_by_id, fullname: resDetail.packing_by_name };
                    data.packing_due_date = resDetail.packing_due_date;
                    data.notes = resDetail.notes;
                    let newOrderArrays: ExtenSaleOrderItem[] = []
                    if (resDetail.items && resDetail.items.length > 0) {
                        newOrderArrays = resDetail?.items?.map(productItem => {
                            let newProduct = new ExtenSaleOrderItem();
                            newProduct.barcode = productItem.barcode;
                            newProduct.id_update = productItem.id;
                            newProduct.sku = productItem.sku;
                            newProduct.image_ids = productItem.image_ids;
                            newProduct.name = productItem.name;
                            newProduct.order_id = productItem.order_id;
                            newProduct.product_id = productItem.product_id;
                            newProduct.quality_export = productItem.quality;
                            newProduct.counting_units = productItem.counting_units;
                            newProduct.quantity = productItem.expected_qty.map(el => {
                                let newExpectQuanty = new IQuantityCreateOrder()
                                newExpectQuanty.counting_unit_id = el.counting_unit_id;
                                newExpectQuanty.counting_unit_name = el.counting_unit_name;
                                newExpectQuanty.real_price = el.price;
                                newExpectQuanty.qty_ordered = el.qty;
                                return newExpectQuanty
                            });
                            if (productItem.real_qty_exported) {
                                newProduct.real_qty_export = productItem.real_qty_exported && productItem.real_qty_exported.map(el => {
                                    let newRealQty = new IQuantityExportCompound()
                                    newRealQty.unit = { id: el.counting_unit_id, name: el.counting_unit_name };
                                    newRealQty.quantity = el.qty;
                                    return newRealQty
                                });
                            }
                            if (!productItem.real_qty_exported) {
                                newProduct.real_qty_export = productItem.expected_qty && productItem.expected_qty.map(el => {
                                    let newRealQty = new IQuantityExportCompound()
                                    newRealQty.unit = { id: el.counting_unit_id, name: el.counting_unit_name };
                                    newRealQty.quantity = el.qty;
                                    return newRealQty
                                });
                            }
                            return newProduct
                        })
                    }
                    if (resDetail.order_info && resDetail.order_info.length > 0) {
                        data.orders_selected = resDetail.order_info.map(order => {
                            let item = new ExportOrderExtends()
                            item.code = order.code
                            item.created_at = order.created_at
                            item.id = order.id
                            item.sales_order_items = newOrderArrays.filter(el => el.order_id == order.id)
                            return item
                        })
                    }
                }
    
                if (data.type === EXPORT_TYPE.PACKING && data.reference_type.includes(REFERENCE_TYPE.REFERENCE_TYPE_REQUEST_PACKING)) {
                    data.data_request_packing = []
                    data.packing_by_id = resDetail.packing_by_id;
                    data.packing_by = { id: resDetail.packing_by_id, fullname: resDetail.packing_by_name };
                    data.packing_due_date = resDetail.packing_due_date;
                    data.notes = resDetail.notes;
                    let newProductArrays: ProductExportExtends[] = []
                    if (resDetail.items && resDetail.items.length > 0) {
                        newProductArrays = resDetail?.items?.map(productItem => {
                            let newProduct = new ProductExportExtends();
                            newProduct.barcode = productItem.barcode;
                            newProduct.id_update = productItem.id;
                            newProduct.sku = productItem.sku;
                            newProduct.image_ids = productItem.image_ids;
                            newProduct.name = productItem.name;
                            newProduct.order_id = productItem.order_id;
                            newProduct.request_packing_id = productItem.request_packing_id;
                            newProduct.product_id = productItem.product_id;
                            newProduct.quality_export = productItem.quality;
                            newProduct.counting_units = productItem.counting_units;
                            newProduct.qty_export = productItem.expected_qty.map(el => {
                                let newExpectQuanty = new IQuantityExportCompound()
                                newExpectQuanty.unit = { id: el.counting_unit_id, name: el.counting_unit_name };
                                newExpectQuanty.quantity = el.qty;
                                return newExpectQuanty
                            });
                            if (productItem.real_qty_exported) {
                                newProduct.real_qty_export = productItem.real_qty_exported && productItem.real_qty_exported.map(el => {
                                    let newRealQty = new IQuantityExportCompound()
                                    newRealQty.unit = { id: el.counting_unit_id, name: el.counting_unit_name };
                                    newRealQty.quantity = el.qty;
                                    return newRealQty
                                });
                            }
                            if (!productItem.real_qty_exported) {
                                newProduct.real_qty_export = productItem.expected_qty && productItem.expected_qty.map(el => {
                                    let newRealQty = new IQuantityExportCompound()
                                    newRealQty.unit = { id: el.counting_unit_id, name: el.counting_unit_name };
                                    newRealQty.quantity = el.qty;
                                    return newRealQty
                                });
                            }
                            return newProduct
                        })
                    }
                    if (resDetail.request_packing_info && resDetail.request_packing_info.length > 0) {
                        data.data_request_packing = resDetail.request_packing_info.map(bill => {
                            let item = new WarehouseResquestPackingExtend()
                            item.code = bill.code
                            item.created_at = bill.created_at
                            item.id = bill.id
                            item.products = newProductArrays.filter(el => el.request_packing_id == bill.id)
                            return item
                        })
                    }
                }
    
                if (data.type === EXPORT_TYPE.PACKING && data.reference_type.includes(REFERENCE_TYPE.REFERENCE_TYPE_PACKING)) {
                    data.data_packing_bill = []
                    data.packing_by_id = resDetail.packing_by_id;
                    data.packing_by = { id: resDetail.packing_by_id, fullname: resDetail.packing_by_name };
                    data.packing_due_date = resDetail.packing_due_date;
                    data.notes = resDetail.notes;
                    let newProductArrays: ProductExportExtends[] = []
                    if (resDetail.items && resDetail.items.length > 0) {
                    let ids = resDetail.items.map(el => el.product_id)
                    let newOrderArrays = await getProductsByOrderIds(ids)
                        newProductArrays = resDetail?.items?.map(productItem => {
                            let newProduct = new ProductExportExtends();
                            newProduct.barcode = productItem.barcode;
                            newProduct.id_update = productItem.id;
                            newProduct.sku = productItem.sku;
                            newProduct.image_ids = productItem.image_ids;
                            newProduct.name = productItem.name;
                            newProduct.order_id = productItem.order_id;
                            newProduct.product_id = productItem.product_id;
                            newProduct.packing_list_id = productItem.packing_list_id;
                            newProduct.quality_export = productItem.quality;
                            newProduct.counting_units = productItem.counting_units;
                            newProduct.qty_export = productItem.expected_qty.map(el => {
                                let newExpectQuanty = new IQuantityExportCompound()
                                newExpectQuanty.unit = { id: el.counting_unit_id, name: el.counting_unit_name };
                                newExpectQuanty.quantity = el.qty;
                                return newExpectQuanty
                            });
                            if (productItem.real_qty_exported) {
                                newProduct.real_qty_export = productItem.real_qty_exported && productItem.real_qty_exported.map(el => {
                                    let newRealQty = new IQuantityExportCompound()
                                    newRealQty.unit = { id: el.counting_unit_id, name: el.counting_unit_name };
                                    newRealQty.quantity = el.qty;
                                    return newRealQty
                                });
                            }
                            if (!productItem.real_qty_exported) {
                                newProduct.real_qty_export = productItem.expected_qty && productItem.expected_qty.map(el => {
                                    let newRealQty = new IQuantityExportCompound()
                                    newRealQty.unit = { id: el.counting_unit_id, name: el.counting_unit_name };
                                    newRealQty.quantity = el.qty;
                                    return newRealQty
                                });
                            }
                            newProduct.ingredient_products = newOrderArrays.find(el => el.id == newProduct.product_id)?.ingredient_products
                            return newProduct
                        })
                    }
                    if (resDetail.packing_list_info && resDetail.packing_list_info.length > 0) {
                        data.data_packing_bill = resDetail.packing_list_info.map(bill => {
                            let item = new WarehouseExportPackingExtend()
                            item.code = bill.code
                            item.created_at = bill.created_at
                            item.id = bill.id
                            item.products = newProductArrays.filter(el => el.packing_list_id == bill.id)
                            return item
                        })
                    }
                }
    
                if (data.type === EXPORT_TYPE.OTHER || data.type === EXPORT_TYPE.FIX_OTHER) {
                    data.receive_by = resDetail.receive_by;
                    data.receive_due_date = resDetail.receive_due_date;
                    data.notes = resDetail.notes;
                    if (resDetail?.items && resDetail.items.length > 0) {
                        data.products = resDetail.items.map((item) => {
                            let newProduct = new ProductExportExtends()
                            newProduct.barcode = item.barcode;
                            newProduct.id_update = item.id;
                            newProduct.counting_units = item.counting_units;
                            newProduct.qty_export = item.expected_qty.map(el => {
                                let newQuantity = new IQuantityExportCompound()
                                newQuantity.unit = { id: el.counting_unit_id, name: el.counting_unit_name };
                                newQuantity.quantity = el.qty;
                                return newQuantity
                            });
                            if (item.real_qty_exported) {
                                newProduct.real_qty_export = item.real_qty_exported && item.real_qty_exported.map(el => {
                                    let newRealQty = new IQuantityExportCompound()
                                    newRealQty.unit = { id: el.counting_unit_id, name: el.counting_unit_name };
                                    newRealQty.quantity = el.qty;
                                    return newRealQty
                                });
                            }
                            if (!item.real_qty_exported) {
                                newProduct.real_qty_export = item.expected_qty && item.expected_qty.map(el => {
                                    let newRealQty = new IQuantityExportCompound()
                                    newRealQty.unit = { id: el.counting_unit_id, name: el.counting_unit_name };
                                    newRealQty.quantity = el.qty;
                                    return newRealQty
                                });
                            }
                            newProduct.image_ids = item.image_ids;
                            newProduct.name = item.name;
                            newProduct.note = item.notes;
                            newProduct.product_id = item.product_id;
                            newProduct.id = item.product_id;
                            newProduct.quality_export = item.quality;
                            newProduct.sku = item.sku;
                            return newProduct
                        })
                    }
                }
    
                if (data.type === EXPORT_TYPE.TRANSITION && data.reference_subtab == REFERENCE_SUBTAB.TRANSFER_REASON_TYPE_PRODUCT) {
                    data.warehouse_import = resDetail.transfer_to_warehouse_info
                    data.user_import = { id: resDetail.to_warehouse_received_by_id }
                    data.ship_by_user_id = resDetail.ship_by_user_id
                    data.ship_by_user_info = resDetail.ship_by_user_info
                    data.ship_by_vendor_id = resDetail.ship_by_vendor_id
                    data.ship_by_vendor_info = resDetail.ship_by_vendor_info
                    data.shipping_fee = Number(resDetail.shipping_fee);
                    data.data_transfer = []
                    let itemOfTranferBill: (ProductExportExtends & PackageExport)[] = []
                    if (resDetail.items && resDetail.items.length > 0) {
                        itemOfTranferBill = resDetail?.items?.map(productItem => {
                            let newProduct = new ProductExportExtends();
                            newProduct.barcode = productItem.barcode;
                            newProduct.id_update = productItem.id;
                            newProduct.sku = productItem.sku;
                            newProduct.image_ids = productItem.image_ids;
                            newProduct.transfer_list_id = productItem.transfer_list_id;
                            newProduct.name = productItem.name;
                            newProduct.order_id = productItem.order_id;
                            newProduct.product_id = productItem.product_id;
                            newProduct.quality_export = productItem.quality;
                            newProduct.counting_units = productItem.counting_units;
                            newProduct.qty_export = productItem.expected_qty.map(el => {
                                let newExpectQuanty = new IQuantityExportCompound()
                                newExpectQuanty.unit = { id: el.counting_unit_id, name: el.counting_unit_name };
                                newExpectQuanty.quantity = el.qty;
                                return newExpectQuanty
                            });
                            if (productItem.real_qty_exported) {
                                newProduct.real_qty_export = productItem.real_qty_exported && productItem.real_qty_exported.map(el => {
                                    let newRealQty = new IQuantityExportCompound()
                                    newRealQty.unit = { id: el.counting_unit_id, name: el.counting_unit_name };
                                    newRealQty.quantity = el.qty;
                                    return newRealQty
                                });
                            }
                            if (!productItem.real_qty_exported) {
                                newProduct.real_qty_export = productItem.expected_qty && productItem.expected_qty.map(el => {
                                    let newRealQty = new IQuantityExportCompound()
                                    newRealQty.unit = { id: el.counting_unit_id, name: el.counting_unit_name };
                                    newRealQty.quantity = el.qty;
                                    return newRealQty
                                });
                            }
                            return newProduct
                        })
                    }
                    if (resDetail.transfer_list_info && resDetail.transfer_list_info.length > 0) {
                        data.data_transfer = resDetail.transfer_list_info.map(bill => {
                            let item = new WarehouseTransferModelExtend()
                            item.code = bill.code
                            item.created_at = bill.created_at
                            item.id = bill.id
                            item.items = itemOfTranferBill.filter(el => el.transfer_list_id == bill.id)
                            return item
                        })
                    }
                    let otherItem = itemOfTranferBill.filter(el => Boolean(el.transfer_list_id) == false)
                    if (otherItem.length > 0) {
                        let billOther = new WarehouseTransferModelExtend()
                        billOther.type_temp = "other";
                        billOther.items = otherItem
                        data.data_transfer = [...data.data_transfer || [], billOther]
                    }
                }
    
                if (data.type === EXPORT_TYPE.TRANSITION && data.reference_subtab == REFERENCE_SUBTAB.TRANSFER_REASON_TYPE_PACKAGE) {
                    data.warehouse_import = resDetail.transfer_to_warehouse_info
                    data.user_import = { id: resDetail.to_warehouse_received_by_id }
                    data.ship_by_user_id = resDetail.ship_by_user_id
                    data.ship_by_user_info = resDetail.ship_by_user_info
                    data.ship_by_vendor_id = resDetail.ship_by_vendor_id
                    data.ship_by_vendor_info = resDetail.ship_by_vendor_info
                    data.shipping_fee = Number(resDetail.shipping_fee);
                    data.data_transfer = []
                    let itemOfTranferBill: (ProductExportExtends & PackageExport)[] = []
                    if (resDetail.items && resDetail.items.length > 0) {
                        itemOfTranferBill = resDetail.items.map(item => {
                            let newPackage = new PackageExport();
                            newPackage.package_id = item.package_id;
                            newPackage.transfer_list_id = item.transfer_list_id;
                            newPackage.id_update = item.id;
                            newPackage.code = item.code;
                            newPackage.quality = item.quality;
                            newPackage.order_id = item.order_id;
                            newPackage.order_info = item.order_info;
                            newPackage.weight = item.package_info.weight;
                            newPackage.long = item.package_info.long;
                            newPackage.width = item.package_info.width;
                            newPackage.height = item.package_info.height;
                            newPackage.id = item.package_info.id;
                            newPackage.package_id = item.package_info.id;
                            newPackage.products = item.package_info.products;
                            return newPackage
                        })
                    }
    
                    if (resDetail.transfer_list_info && resDetail.transfer_list_info.length > 0) {
                        data.data_transfer = resDetail.transfer_list_info.map(bill => {
                            let item = new WarehouseTransferModelExtend()
                            item.code = bill.code
                            item.created_at = bill.created_at
                            item.id = bill.id
                            item.items = itemOfTranferBill.filter(el => el.transfer_list_id == bill.id)
                            return item
                        })
                    }
                    let otherItem = itemOfTranferBill.filter(el => Boolean(el.transfer_list_id) == false)
                    if (otherItem.length > 0) {
                        let billOther = new WarehouseTransferModelExtend()
                        billOther.type_temp = "other";
                        billOther.items = otherItem
                        data.data_transfer = [...data.data_transfer || [], billOther]
                    }
                }
            }
        } catch (error) {
            console.error(error, "error")
        }

    }

    const getProductsByOrderIds = async (orderIds: number[]) => {
        if (orderIds.length > 0) {
            let param = {
                id: orderIds.join(','),
            }
            let res = await ProductAPI.listProduct(param);
            if (res.Status) {
                return res.Data.data
            }
        }
        return [];
    }

    return {
        initData,
        dataDetail,
        setDataDetail
    }
}