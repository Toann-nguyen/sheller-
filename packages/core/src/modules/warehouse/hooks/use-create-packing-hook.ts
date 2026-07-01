import moment from "moment";
import { useState } from "react";
import { ComBoPackingSelected, ConfigPackageModel, CreatePackingWarehouseModel, NewProductExtends, NewProductPacking, PackingOrderExtends, PackingPackageModel, PackingStatus, ProductComBoExtends, ProductInCombo, Quantity, SaleOrderItemExtend, WarehouseAPI } from "../../../based/servers";
import { CountingUnitQuantityModel, PACKING_WAREHOUSE_STATUS, WAREHOUSE_PACKING_TYPE } from "../../../models";
import { useCoreStores } from "../../../stores";

export const useCreatePackingHooks = (data: CreatePackingWarehouseModel) => {
    const { sessionStore } = useCoreStores();
    const [configPackage, setConfigPackage] = useState<any[]>([]);
    const calculateExpectedQty = (counting_units, qty_product) => {
        let total = 0;
        const lastUnitRatio = counting_units[counting_units.length - 1].ratio;
        for (let i = 0; i < qty_product.length; i++) {
            const temp = qty_product[i];
            const unit = counting_units.find(x => x.id === temp.counting_unit_id);
            if (unit) {
                const ratio = lastUnitRatio / unit.ratio;
                total += temp.qty * ratio;
            }
        }
        return total;
    }

    const convertToProduct = (x) => {

        let p = new ProductComBoExtends();
        p.idUpdate = x.id;
        p.id = x.product_id;
        p.counting_units = x.counting_units
        p.barcode = x.barcode;
        p.packing_status = x.status;
        p.qty_product = x.quantity;
        p.quantity_packed = x.quantity_packed;
        p.name = x.name;
        p.sku = x.sku;
        const total = calculateExpectedQty(p.counting_units, p.qty_product);
        p.ingredient_products = x.products.map((y) => {
            let pInCombo = new ProductInCombo();
            Object.assign(pInCombo, y);
            pInCombo.quantity = y.quantity;
            pInCombo.expected_qty = y.quantity.map(x => {
                let s = new Quantity()
                s.qty = x.qty * total,
                    s.counting_unit_id = x.counting_unit_id,
                    s.counting_unit_name = x.counting_unit_name
                return s
            });
            pInCombo.product_id = y.product_id;
            pInCombo.product_name = y.product_name;
            pInCombo.product_sku = y.product_sku;
            pInCombo.product_barcode = y.product_barcode;
            pInCombo.counting_units = y.counting_units;
            pInCombo.real_qty = (!y.real_qty || y.real_qty.length === 0) ? y.quantity.map(x => {
                let s = new Quantity()
                s.qty = 0;
                s.counting_unit_id = x.counting_unit_id;
                s.counting_unit_name = x.counting_unit_name;
                return s
            }) : y.real_qty;
            pInCombo.quality = y.quality;
            return pInCombo

        })

        p.config = {
            id_template: x.template_id,
            name: x.template_name,
            specifications: {
                id: x.specification_id,
                name: x.specification_name,
            },
            material: {
                id: x.material_id,
                name: x.material_name,
            },
            long: x.long,
            width: x.width,
            height: x.height,
            weight: x.weight
        }

        return p;
    }

    const convertToNewProduct = (x) => {
        let p = new NewProductExtends();
        p.idUpdate = x.id;
        p.id = x.product_id;
        p.counting_units = x.counting_units
        p.barcode = x.barcode;
        p.packing_status = x.status;
        p.qty_product = x.quantity;
        p.quantity_packed = x.quantity_packed;
        p.name = x.name;
        p.sku = x.sku;
        const total = calculateExpectedQty(p.counting_units, p.qty_product);
        p.ingredient_products = x.products.map((y) => {
            let pInCombo = new ProductInCombo();
            Object.assign(pInCombo, y);
            pInCombo.quantity = y.quantity;
            pInCombo.expected_qty = y.quantity.map(x => {
                let s = new Quantity()
                s.qty = x.qty * total,
                    s.counting_unit_id = x.counting_unit_id,
                    s.counting_unit_name = x.counting_unit_name

                return s
            });
            pInCombo.product_id = y.product_id;
            pInCombo.product_name = y.product_name;
            pInCombo.product_sku = y.product_sku;
            pInCombo.product_barcode = y.product_barcode;
            pInCombo.counting_units = y.counting_units;
            pInCombo.real_qty = (!y.real_qty || y.real_qty.length === 0) ? y.quantity.map(x => {
                let s = new Quantity()
                s.qty = 0;
                s.counting_unit_id = x.counting_unit_id;
                s.counting_unit_name = x.counting_unit_name;
                return s
            }) : y.real_qty;
            pInCombo.quality = y.quality;
            return pInCombo
        })
        p.config = {
            id_template: x.template_id,
            name: x.template_name,
            specifications: {
                id: x.specification_id,
                name: x.specification_name,
            },
            material: {
                id: x.material_id,
                name: x.material_name,
            },
            long: x.long,
            width: x.width,
            height: x.height,
            weight: x.weight
        }
        return p;
    }

    const getDetailPack = async (id) => {
        let param = {
            include: "packages,groups_bundles,redundant_products"
        }
        let res = await WarehouseAPI.getPackageDetail(id, param);
        if (res.Status) {

            return res.Data.data;
        }
        return undefined;
    }
    const initData = async (result?: any) => {
        let resDetail = result;
        if (!result)
            resDetail = await getDetailPack(data.id);
        if (resDetail) {
            data.id = resDetail.id;
            data.code = resDetail.code;
            data.packing_by = resDetail.packing_by;
            data.status = resDetail.status
            data.step = resDetail.status === PACKING_WAREHOUSE_STATUS.STATUS_DRAFT ? PACKING_WAREHOUSE_STATUS.STATUS_NEW : resDetail.status;
            data.type = resDetail.reason_type;
            data.created_by = resDetail.created_by;
            data.warehouse = resDetail.warehouse;
            data.reference_type = resDetail.reference_type ? resDetail.reference_type : [];
            data.storekeeper = resDetail.storekeeper;
            if (!resDetail.storekeeper.id) {
                data.storekeeper = {
                    id: sessionStore.warehouse_working.managed_by.id,
                    fullname: sessionStore.warehouse_working.managed_by.fullname
                }
            }
            data.due_date = resDetail.due_date ? moment(resDetail.due_date).format("YYYY-MM-DD") : moment().format("YYYY-MM-DD");
            data.packing_at = resDetail.packing_at ? moment(resDetail.packing_at).format("YYYY-MM-DD") : moment().format("YYYY-MM-DD");
            data.created_at = resDetail.created_at ? moment(resDetail.created_at).format("YYYY-MM-DD") : moment().format("YYYY-MM-DD");
            if (resDetail.order_ids && resDetail.order_ids.length > 0) {
                data.order_selected = resDetail.order_info.map((order) => {
                    let o = new PackingOrderExtends();
                    o.id = order.id;
                    o.code = order.code;
                    o.created_at = order.created_at;
                    o.buyer_address = order.buyer_address;
                    o.buyer_name = order.buyer_name;
                    o.buyer_phone_number = order.buyer_phone_number;
                    o.shipping_vendor = order.shipping_vendor;
                    o.sales_order_items = order.sales_order_items.map(p => {
                        let p1 = new SaleOrderItemExtend();
                        Object.assign(p1, p);
                        return p1;
                    })
                    return o;
                })

                if (data.status == PACKING_WAREHOUSE_STATUS.STATUS_PACK_CONFIGURATION || resDetail.status === PACKING_WAREHOUSE_STATUS.STATUS_NEW) {
                    data.order_selected.map((item) => {
                        item.sales_order_items?.map((obj) => {
                            const temp = obj.qty_in_pack!.map(x => {
                                let s = new CountingUnitQuantityModel()
                                s.qty = 0;
                                s.counting_unit_id = x.counting_unit_id;
                                s.counting_unit_name = x.counting_unit_name;
                                return s

                            })
                            let p = new SaleOrderItemExtend();
                            p.qty_packed = obj.qty_packed;
                            p.qty_packing = obj.qty_packing;
                            p.real_qty = (!obj.real_qty || obj.real_qty.length === 0) ? temp : obj.real_qty
                            return p
                        })
                    })
                }
            }
            if (resDetail.packages && resDetail.packages.length > 0) {
                data.data_package = resDetail.packages.map((item) => {
                    let pack = new PackingPackageModel();
                    pack.id = item.id;
                    pack.code = item.code;
                    pack.packing_status = item.status;
                    pack.order_id = item.order_id;
                    let config = new ConfigPackageModel()
                    let spec = configPackage.find(x => x.id === item.specification?.id);
                    config = {
                        id_template: item.template?.id,
                        name: item.template?.name,
                        specifications: spec,
                        material: spec?.package_materials?.find(x => x.id === item.material?.id),
                        long: item.long,
                        width: item.width,
                        height: item.height,
                        weight: item.weight,
                        note: item.note
                    }
                    pack.config = config;
                    pack.shipping_address = item.shipping_address;
                    pack.ship_vendor_code = item.ship_vendor_code
                    console.log('item.products', item.products)
                    pack.products = item.products?.map(obj => {
                        let order = data.order_selected.find(x => x.id === item.order_id);
                        let p: SaleOrderItemExtend = new SaleOrderItemExtend();
                        if (order) {
                            let productInfo: SaleOrderItemExtend | undefined = order.sales_order_items?.find(x => x.product_id === obj.product_id);
                            if (productInfo) {
                                Object.assign(p, productInfo);
                                productInfo.qty_packed = obj.expected_qty;
                                p.qty_in_pack = obj.expected_qty;
                                p.real_qty = (!obj.real_qty || obj.real_qty.length === 0) ? obj.expected_qty.map(x => {
                                    let s = new Quantity()
                                    s.qty = 0;
                                    s.counting_unit_id = x.counting_unit_id;
                                    s.counting_unit_name = x.counting_unit_name;
                                    return s
                                }) : obj.real_qty,
                                    p.quality = obj.quality;
                            }
                        }

                        return p;
                    })
                    return pack;
                })

            }

            if (data.type === WAREHOUSE_PACKING_TYPE.COMBO) {
                data.dataComboProduct = resDetail.request_packing_info.map((x => {
                    let obj = new ComBoPackingSelected();
                    obj.id = x.id;
                    obj.code = x.code;
                    obj.created_at = x.created_at;
                    let dataProducts = resDetail.groups_bundles.filter(y => y.request_packing_id === x.id);
                    if (dataProducts.length > 0) {
                        let products: ProductComBoExtends[] = dataProducts.map((x) => {
                            let p: ProductComBoExtends = convertToProduct(x);
                            return p;
                        });
                        obj.products = products;
                    }
                    return obj;
                }
                ));
                let othersData = resDetail.groups_bundles.filter(x => !x.request_packing_id);
                if (othersData.length > 0) {
                    let obj = new ComBoPackingSelected();
                    obj.type_temp = 'other';
                    let products: ProductComBoExtends[] = othersData.map((x) => {
                        let p: ProductComBoExtends = convertToProduct(x)
                        return p;
                    });
                    obj.products = products;
                    data.dataComboProduct = [...data.dataComboProduct, obj];

                }
            }
            if (data.type === WAREHOUSE_PACKING_TYPE.NEW_PRODUCT) {
                data.dataNewProduct = resDetail.request_packing_info.map((x => {
                    let obj = new NewProductPacking();
                    obj.id = x.id;
                    obj.code = x.code;
                    obj.created_at = x.created_at;
                    let dataProducts = resDetail.groups_bundles.filter(y => y.request_packing_id === x.id && y.request_packing_id != null);
                    if (dataProducts.length > 0) {
                        let products: NewProductExtends[] = dataProducts.map((x) => {
                            let p: NewProductExtends = convertToProduct(x)

                            return p;
                        });
                        obj.products = products;
                    }
                    return obj;
                }
                ));
                let othersData = resDetail.groups_bundles.filter(x => x.request_packing_id === null);
                if (othersData.length > 0) {
                    let obj = new NewProductPacking();
                    obj.type_temp = 'other';
                    let products: NewProductExtends[] = othersData.map((x) => {
                        let p: NewProductExtends = convertToNewProduct(x)
                        return p;
                    });
                    obj.products = products;
                    data.dataNewProduct = [...data.dataNewProduct, obj];
                }
            }

        }

    }

    const convertProductToParam = (dataList: ComBoPackingSelected[] | NewProductPacking[]) => {
        let groups_bundles: any[] = []
        dataList?.map((item) => {
            item.products?.map((obj) => {
                let products = obj.ingredient_products?.map((subP) => {
                    const total = calculateExpectedQty(obj.counting_units, obj.qty_product);
                    let product = {
                        product_id: subP.product_id,
                        product_name: subP.product_name,
                        product_sku: subP.product_sku,
                        product_barcode: subP.product_barcode,
                        counting_units: obj.counting_units,
                        ingredient_qty: obj.quantity,
                        quantity: subP.quantity,
                        expected_qty: subP.quantity.map(x => {
                            let s = new Quantity()
                            s.qty = x.qty * total;
                            s.counting_unit_id = x.counting_unit_id;
                            s.counting_unit_name = x.counting_unit_name;

                            return s
                        }),
                        real_qty: (!subP.real_qty || subP.real_qty.length === 0) ? subP.quantity.map(x => {
                            let s = new Quantity()
                            s.qty = 0;
                            s.counting_unit_id = x.counting_unit_id;
                            s.counting_unit_name = x.counting_unit_name;
                            return s
                        }) : subP.real_qty,
                        quality: subP.quality,
                    }

                    return product;
                })
                let objTemp = {
                    id: obj.idUpdate,
                    sku: obj.sku,
                    barcode: obj.barcode,
                    packing_lists_id: data.id,
                    product_id: obj.id,
                    name: obj.name,
                    request_packing_id: item.id,
                    template: obj.config?.id_template ? {
                        id: obj.config?.id_template,
                        name: obj.config?.name,
                    } : undefined,
                    specification: obj.config?.specifications ? {
                        id: obj.config?.specifications?.id,
                        name: obj.config?.specifications?.name,
                    } : undefined,
                    material: obj.config?.material ? {
                        id: obj.config?.material?.id,
                        name: obj.config?.material?.name
                    } : undefined,
                    width: obj.config?.width,
                    height: obj.config?.height,
                    long: obj.config?.long,
                    weight: obj.config?.weight,
                    quantity: obj.qty_product,
                    quantity_packed: obj.quantity_packed,
                    counting_units: obj.counting_units,
                    products: products,
                    status: obj.packing_status ? obj.packing_status : PackingStatus.STATUS_NEW,
                }
                groups_bundles.push(objTemp);
            })
        });
        return groups_bundles;
    }

    return {
        initData,
        configPackage,
        setConfigPackage,
        getDetailPack,
        convertProductToParam,
    }
}