import { observer } from "mobx-react";
import React, { useContext } from "react";
import { IBaseContextLocalType, useBaseContextLocalProvider } from "../../../based/context";
import { IOrder, IProduct, IQuantityModel, InventoryOrderModel, InventoryPackageExtend, InventoryPositionModel, InventoryProductModel, InventoryTransitBillModel } from "../../../based/servers";
import { TRANSFER_TYPE, TransferModel, WarehouseLocationModel } from "../../../models";
import { useCreateInventorysContext } from "./create-inventory-context";

export class InventoryProductsContextType extends IBaseContextLocalType<any> {
    addProductItem!: (value: IProduct[]) => void
    addPositionToList!: (value: WarehouseLocationModel[]) => void
    addOrderItem!: (value: IOrder[]) => void
    addRequestPackingBill!: (value: TransferModel[]) => void
    removeItem!: (value: any) => void
}

interface IProviderProps {
    children: React.ReactChild
    data?: InventoryProductModel[] | InventoryTransitBillModel[] | InventoryOrderModel[];
}

export const InventoryProductsContext = React.createContext<InventoryProductsContextType | null>(null)

export function useInventoryContext(): InventoryProductsContextType {
    return useContext(InventoryProductsContext) as InventoryProductsContextType
}

const InventoryProductPovider = observer(({ children, data }: IProviderProps) => {
    const context = useBaseContextLocalProvider<any, any>(data || [])
    const createBillContext = useCreateInventorysContext()

    const addProductItem = (items: IProduct[]) => {
        let newArray: InventoryProductModel[] = [];
        items.forEach(item => {
            let newProduct = new InventoryProductModel()
            Object.assign(newProduct, { ...item })
            let newQuantity = new IQuantityModel();
            newQuantity.unit = item.counting_units && item.counting_units?.length > 0 ? item.counting_units[0] : {}
            newProduct.real_qty_checking = [newQuantity]
            if (createBillContext.data.products.find(e => e?.id == item?.id)) {
            } else {
                newArray.push(newProduct)
            }
        })
        createBillContext.data.products = [...createBillContext.data.products, ...newArray]
    }
    const addPositionToList = (positions: WarehouseLocationModel[]) => {
        positions.forEach((item) => {
            if (createBillContext.data.positions?.find(x => x.id == item.id)) {
                return
            } else {
                let newPosition = { ...new InventoryPositionModel(), ...item }
                newPosition.products = item.products?.map((obj) => {
                    let newProduct = new InventoryProductModel()
                    newProduct.id = obj.product_id;
                    newProduct.name = obj.name;
                    newProduct.barcode = obj.barcode;
                    newProduct.sku = obj.sku;
                    newProduct.image_ids = obj.image_ids;
                    newProduct.counting_units = obj.counting_units;
                    newProduct.system_quantity = []
                    if (obj.quantity && obj.quantity.length > 0) {
                        newProduct.system_quantity = obj.quantity.map((el) => {
                            let newExpectedQty = new IQuantityModel()
                            newExpectedQty.unit = { id: el.counting_unit_id, name: el.counting_unit_name };
                            newExpectedQty.quantity = el.qty_ordered;
                            return newExpectedQty
                        })
                    }
                    return newProduct
                })
                createBillContext.data.positions = [...createBillContext.data.positions || [], newPosition]
            }
        })
    }

    const addOrderItem = (orders: IOrder[]) => {
        orders.forEach((item) => {
            if (createBillContext.data.orders?.find(x => x.id == item.id)) {
                return
            } else {
                if (item.sales_order_items && item.sales_order_items?.length > 0) {
                    let newOrder = { ...new InventoryOrderModel(), ...item }
                    newOrder.products = item.sales_order_items.map((obj) => {
                        let newProduct = new InventoryProductModel()
                        newProduct.id = obj.product_id;
                        newProduct.name = obj.name;
                        newProduct.barcode = obj.barcode;
                        newProduct.sku = obj.sku;
                        newProduct.image_ids = obj.image_ids;
                        newProduct.counting_units = obj.counting_units;
                        newProduct.expected_quantity = []
                        if (obj.quantity && obj.quantity.length > 0) {
                            newProduct.expected_quantity = obj.quantity.map((el) => {
                                let newExpectedQty = new IQuantityModel()
                                newExpectedQty.unit = { id: el.counting_unit_id, name: el.counting_unit_name };
                                newExpectedQty.quantity = el.qty_ordered;
                                return newExpectedQty
                            })
                        }
                        return newProduct
                    })
                    createBillContext.data.orders = [...createBillContext.data.orders || [], newOrder]
                }
            }
        })
    }

    const addRequestPackingBill = (transferBill: TransferModel[]) => {
        createBillContext.data.transfer_type = transferBill[0].reason_type!
        transferBill.forEach(item => {
            if (createBillContext.data.transit_bill?.find(x => x.id == item.id)) {
                return
            } else {
                if (item.reason_type == TRANSFER_TYPE.PRODUCT) {
                    try {
                        let newDataTransfer = new InventoryTransitBillModel()
                        newDataTransfer.id = item.id
                        newDataTransfer.code = item.code
                        newDataTransfer.created_at = item.created_at
                        newDataTransfer.reason_type = item.reason_type
                        newDataTransfer.products = item.items?.map(obj => {
                            let newProduct = new InventoryProductModel()
                            newProduct.id = obj.product_id;
                            newProduct.name = obj.name;
                            newProduct.barcode = obj.barcode;
                            newProduct.sku = obj.sku;
                            newProduct.image_ids = obj.image_ids;
                            newProduct.counting_units = obj.counting_units;
                            newProduct.expected_quantity = []
                            if (obj.expected_qty && obj.expected_qty.length > 0) {
                                newProduct.expected_quantity = obj.expected_qty.map((el) => {
                                    let newExpectedQty = new IQuantityModel()
                                    newExpectedQty.unit = { id: el.counting_unit_id, name: el.counting_unit_name };
                                    newExpectedQty.quantity = el.qty;
                                    return newExpectedQty
                                })
                            }
                            return newProduct
                        })
                        createBillContext.data.transit_bill = [...createBillContext.data.transit_bill || [], newDataTransfer]
                    } catch (error) {
                        console.log(error)
                    }
                }
                if (item.reason_type == TRANSFER_TYPE.PACKAGE) {
                    let newDataTransfer = new InventoryTransitBillModel()
                    newDataTransfer.id = item.id
                    newDataTransfer.code = item.code
                    newDataTransfer.created_at = item.created_at
                    newDataTransfer.reason_type = item.reason_type
                    newDataTransfer.packages = item.items?.map(obj => {
                        let newPackage = Object.assign(new InventoryPackageExtend(), obj.package_info)
                        newPackage.id = obj.package_id
                        newPackage.order_info = obj.order_info
                        newPackage.order_id = obj.order_id
                        return newPackage
                    })
                    createBillContext.data.transit_bill = [...createBillContext.data.transit_bill || [], newDataTransfer]
                }
            }
        })
    }


    const removeItem = (id: any) => {
        createBillContext.data.products = createBillContext.data.products.filter((e) => e.id !== id)
    }

    return <InventoryProductsContext.Provider
        value={{
            ...context,
            addProductItem,
            addPositionToList,
            addRequestPackingBill,
            addOrderItem,
            removeItem,
        }}>
        {children}
    </InventoryProductsContext.Provider>
})
export { InventoryProductPovider };

