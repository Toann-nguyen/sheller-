import { observer } from "mobx-react";
import React, { useContext } from "react";
import { IBaseContextLocalType, useBaseContextLocalProvider } from "../../../based/context";
import { EXPORT_TYPE, ExtenSaleOrderItem, IOrder, IProduct, IQuantityExportCompound, PackageExport, ProductExportExtends, WarehouseExportPackingExtend, WarehouseResquestPackingExtend, WarehouseTransferModelExtend } from "../../../based/servers";
import { REFERENCE_SUBTAB } from "../../../models";
import { useCreateExportWarehousesContext } from "./create-export-warehouse-context";

export class WarehouseExportProductsContextType extends IBaseContextLocalType<ProductExportExtends | PackageExport | ExtenSaleOrderItem | WarehouseTransferModelExtend | WarehouseResquestPackingExtend | WarehouseExportPackingExtend> {
    addProductItem!: (item: IProduct[]) => void;
    deleteItem!: (item) => void;
    deleteItemBillTransfer!: (item) => void;
    deleteItemOrder!: (item) => void;
    deleteItemRequestPacking!: (item) => void;
    deleteItemPackingBill!: (item) => void;
    addPackage!: (item: PackageExport[]) => void;
    addItemTransferWithoutReference!: (items) => void;
}

interface IProviderProps {
    children: React.ReactChild
    data?: ProductExportExtends[] | IOrder[] | ExtenSaleOrderItem[] | WarehouseTransferModelExtend[] | PackageExport[] | WarehouseResquestPackingExtend[] | WarehouseExportPackingExtend[];
}

export function useProducExportWarehoueContext(): WarehouseExportProductsContextType {
    return useContext(WarehouseExportProductsContext) as WarehouseExportProductsContextType;
}

export const WarehouseExportProductsContext = React.createContext<WarehouseExportProductsContextType | null>(null)
const WarehouseExportProductsProvider = observer(({ children, data }: IProviderProps) => {
    const context = useBaseContextLocalProvider<ProductExportExtends | PackageExport | ExtenSaleOrderItem | WarehouseTransferModelExtend | WarehouseResquestPackingExtend | WarehouseExportPackingExtend | IOrder, any>(data || [])
    const contextCreate = useCreateExportWarehousesContext();
    const addProductItem = (products) => {
        if (contextCreate.data.type == EXPORT_TYPE.OTHER || contextCreate.data.type == EXPORT_TYPE.FIX_OTHER) {
            AddProductWithoutReferenceBill(products)
        }
    }
    const addPackage = (packages: PackageExport[]) => {
        packages?.map(it => {
            if (contextCreate.data.ship_by_vendor_info) {
                it.real_fee = it.transport_estimate_fees.find(el => el.ship_vendor_id == contextCreate.data.ship_by_vendor_info?.id)?.total_fee
            }
            let checkItem = contextCreate.data.packages.find(x => x.id === it.id);
            if (!checkItem) {
                contextCreate.data.packages = [...contextCreate.data.packages || [], it];
            }
        })
    }

    const addItemTransferWithoutReference = (items) => {
        if (items[0].code && items[0].code.includes("KH")) {
            contextCreate.data.reference_subtab = REFERENCE_SUBTAB.TRANSFER_REASON_TYPE_PACKAGE
            addPackageToTransfer(items)
        } else {
            contextCreate.data.reference_subtab = REFERENCE_SUBTAB.TRANSFER_REASON_TYPE_PRODUCT
            addProductToTransfer(items)
        }
    }

    const addProductToTransfer = (products) => {
        products?.map(it => {
            let newItem = new ProductExportExtends()
            newItem = it
            let newQuantiyCompound = new IQuantityExportCompound()
            newQuantiyCompound.unit = it.counting_units![0];
            newQuantiyCompound.quantity = 1;
            newItem.qty_export = [newQuantiyCompound];
            return newItem
        })
        let indexOther = contextCreate.data.data_transfer?.findIndex(x => x.type_temp === "other")
        if (indexOther != undefined && indexOther >= 0) {
            contextCreate.data.data_transfer = contextCreate.data.data_transfer?.map((obj, index) => {
                if (index == indexOther) {
                    for (let index = 0; index < products.length; index++) {
                        const element = products[index];
                        let foundItemProduct = obj.items?.find(x => x.id == element.id);
                        if (!foundItemProduct) {
                            obj.items = [...obj.items || [], element];
                        }
                    }
                }
                return obj;
            })
        } else {
            let model = new WarehouseTransferModelExtend();
            model.type_temp = "other";
            model.items = [...products]
            contextCreate.data.data_transfer = [...contextCreate.data.data_transfer || [], model];
        }
    }

    const checkPackageAreadyInReference = (packages: any[]) => {
        let newPackagesArray = [...packages]
        for (let i = 0; i < newPackagesArray.length; i++) {
            contextCreate.data.data_transfer.forEach(transferBill => {
                let findResult = transferBill.items?.find(x => x.id == newPackagesArray[i].id)
                if (findResult) {
                    newPackagesArray.splice(i, 1)
                }
            })
        }
        return newPackagesArray
    }


    const addPackageToTransfer = (packages: any[]) => {
        const packageIsFiltered = checkPackageAreadyInReference(packages)
        if (packageIsFiltered.length > 0) {
            let indexOther = contextCreate.data.data_transfer?.findIndex(x => x.type_temp === "other")
            if (indexOther != undefined && indexOther >= 0) {
                contextCreate.data.data_transfer = contextCreate.data.data_transfer?.map((obj, index) => {
                    if (index == indexOther) {
                        obj.items = [...obj.items || [], ...packageIsFiltered];
                    }
                    return obj;
                })
            } else {
                let model = new WarehouseTransferModelExtend();
                model.type_temp = "other";
                model.items = [...packageIsFiltered]
                contextCreate.data.data_transfer = [...contextCreate.data.data_transfer || [], model];
            }
        }
    }

    const AddProductWithoutReferenceBill = (items) => {
        let newProductArray: ProductExportExtends[] = []
        items?.forEach(it => {
            let checkItem = context.data?.find(x => x.id === it.id);
            if (!checkItem) {
                let newItem = new ProductExportExtends()
                let newQuantiyCompound = new IQuantityExportCompound()
                newItem = it;
                newQuantiyCompound.unit = it.counting_units![0];
                newQuantiyCompound.quantity = 1;
                newItem.qty_export = [newQuantiyCompound];
                newProductArray.push(newItem)
            }
        })
        contextCreate.data.products = [...contextCreate.data.products || [], ...newProductArray];
    }



    const deleteItem = (item) => {
        contextCreate.data.products = contextCreate.data.products.filter(x => x.id != item.id);
    }

    const deleteItemBillTransfer = (item) => {
        contextCreate.data.data_transfer = contextCreate.data.data_transfer?.filter(x => x.id != item.id);
    }

    const deleteItemOrder = (item) => {
        contextCreate.data.orders_selected = contextCreate.data.orders_selected?.filter(x => x.id != item.id);
    }

    const deleteItemRequestPacking = (item) => {
        contextCreate.data.data_request_packing = contextCreate.data.data_request_packing?.filter(x => x.id != item.id);
    }

    const deleteItemPackingBill = (item) => {
        contextCreate.data.data_packing_bill = contextCreate.data.data_packing_bill?.filter(x => x.id != item.id);
    }




    return <WarehouseExportProductsContext.Provider
        value={{
            ...context,
            addProductItem,
            deleteItem,
            deleteItemBillTransfer,
            deleteItemOrder,
            deleteItemRequestPacking,
            deleteItemPackingBill,
            addPackage,
            addItemTransferWithoutReference,
        }}>
        {children}
    </WarehouseExportProductsContext.Provider>
})
export { WarehouseExportProductsProvider };

