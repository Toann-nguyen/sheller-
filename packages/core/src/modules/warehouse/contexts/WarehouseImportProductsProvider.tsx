import { observer } from "mobx-react";
import React, { useContext, useState } from "react";
import { IBaseContextLocalType, useBaseContextLocalProvider } from "../../../based/context";
import { ExportWarehouseModelExtend, IMPORT_TYPE, IProduct, IQuantityCompound, OrderImportwahouseWidthSaleProduct, OrderWarehouseModelExtend, PackageImportExtend, PackingWarehouseModelExtend, ProductImportExtends } from "../../../based/servers";
import { REFERENCE_RETURN_TYPE, TRANSFER_TYPE } from "../../../models";
import { useCreateImportWarehousesContext } from "./create-import-warehouse-context";

export class WarehouseImportProductsContextType extends IBaseContextLocalType<OrderWarehouseModelExtend | ExportWarehouseModelExtend | OrderImportwahouseWidthSaleProduct | PackingWarehouseModelExtend> {
    addProductOther!: (items: IProduct[]) => void;
    addPackageOther!: (items: any[]) => void;
    onDeleteItem!: (item: OrderWarehouseModelExtend | ExportWarehouseModelExtend | OrderImportwahouseWidthSaleProduct | PackingWarehouseModelExtend) => void;
    addQuantityToProduct!: (item: OrderWarehouseModelExtend | ExportWarehouseModelExtend | OrderImportwahouseWidthSaleProduct, product: ProductImportExtends) => void;
    readFile!: (value: File) => void;
    file?: File;
    removeFile?: () => void;
}

interface IProviderProps {
    children: React.ReactNode
    data?: OrderWarehouseModelExtend[] | ExportWarehouseModelExtend[] | OrderImportwahouseWidthSaleProduct[] | PackingWarehouseModelExtend[];
}

export function useProductImportWarehoueContext(): WarehouseImportProductsContextType {
    return useContext(WarehouseImportProductsContext) as WarehouseImportProductsContextType;
}

export const WarehouseImportProductsContext = React.createContext<WarehouseImportProductsContextType | null>(null)
const WarehouseImportProductsProvider = observer(({ children, data }: IProviderProps) => {
    const context = useBaseContextLocalProvider<OrderWarehouseModelExtend | ExportWarehouseModelExtend | OrderImportwahouseWidthSaleProduct | PackingWarehouseModelExtend, any>(data || [])
    const [file, setFile] = useState<File>();
    const contextCreate = useCreateImportWarehousesContext();

    const addQuantityToProduct = (item: OrderWarehouseModelExtend | ExportWarehouseModelExtend | OrderImportwahouseWidthSaleProduct, product: ProductImportExtends) => {
        const newQuantity = new IQuantityCompound()
        const newExpectedQty = new IQuantityCompound()
        context.data = context.data.map((e) => {
            if (e == item) {
                e?.products?.forEach(element => {
                    if (element.id == product.id && contextCreate.data.step == 1) {
                        element.expected_quantity = [...element.expected_quantity, newExpectedQty]
                    }
                    if (element.id == product.id && contextCreate.data.step != 1) {
                        element.real_quanity = [...element.real_quanity, newQuantity]
                    }
                });
            }
            return e
        })
    }

    const addProductOtherInPurchaseOrder = (item: (ProductImportExtends & IProduct)[]) => {
        let indexOther = contextCreate.data.purchase_order_lists?.findIndex(x => x.type_temp === "other")
        if (indexOther != undefined && indexOther >= 0) {

            contextCreate.data.purchase_order_lists = contextCreate.data.purchase_order_lists?.map((obj, index) => {
                if (index == indexOther) {
                    for (let j = 0; j < item.length; j++) {
                        const element = item[j];
                        if (!obj.products.find(x => x.id == element.id)) {
                            obj.products = [...obj.products || [], element];
                        }
                    }
                }
                return obj;
            })
        } else {
            let model = new OrderWarehouseModelExtend();
            model.type_temp = "other";
            model.products = [...item]
            contextCreate.data.purchase_order_lists = [...contextCreate.data.purchase_order_lists || [], model];
        }
    }

    const addProductOtherInExprtTransitBill = (item: (ProductImportExtends & IProduct)[]) => {
        let indexOther = contextCreate.data.export_list?.findIndex(x => x.type_temp === "other")
        if (indexOther != undefined && indexOther >= 0) {
            contextCreate.data.export_list = contextCreate.data.export_list?.map((obj, index) => {
                if (index == indexOther) {
                    for (let j = 0; j < item.length; j++) {
                        const element = item[j];
                        if (!obj.products.find(x => x.id == element.id)) {
                            obj.products = [...obj.products || [], element];
                        }
                    }
                }
                return obj;
            })
        } else {
            let model = new ExportWarehouseModelExtend();
            model.type_temp = "other";
            model.products = [...item]
            contextCreate.data.export_list = [...contextCreate.data.export_list || [], model];
        }
    }

    const addProductOther = (item: IProduct[]) => {
        let itemArray = item?.map(it => {
            let newItem = Object.assign(new ProductImportExtends(), it)
            let newIQuantityCompound = new IQuantityCompound()
            newIQuantityCompound.unit = it.counting_units![0];
            newIQuantityCompound.quantity = 1;
            newIQuantityCompound.price = it.recent_import_price ? parseInt(it.recent_import_price) : 0;
            newItem.expected_quantity = [newIQuantityCompound];
            return newItem
        })

        if (contextCreate.data.type == IMPORT_TYPE.IMPORT_PERIODICAL) {
            addProductOtherInPurchaseOrder(itemArray)
        }
        if (contextCreate.data.type == IMPORT_TYPE.TRANSITION) {
            addProductOtherInExprtTransitBill(itemArray)
        }
    }

    const onDeleteItem = (item) => {
        if (contextCreate.data.type === IMPORT_TYPE.IMPORT_PERIODICAL) {
            contextCreate.data.purchase_order_lists = contextCreate.data.purchase_order_lists?.filter(x => x != item);
        }
        if (contextCreate.data.type === IMPORT_TYPE.TRANSITION && contextCreate.data.transfer_type === TRANSFER_TYPE.PRODUCT) {
            contextCreate.data.export_list = contextCreate.data.export_list?.filter(x => x != item);
        }
        if (contextCreate.data.type === IMPORT_TYPE.TRANSITION && contextCreate.data.transfer_type === TRANSFER_TYPE.PACKAGE) {
            contextCreate.data.export_list = contextCreate.data.export_list?.filter(x => x != item);
        }
        if (contextCreate.data.type === IMPORT_TYPE.IMPORT_PACK) {
            contextCreate.data.packing_bill_list = contextCreate.data.packing_bill_list?.filter(x => x != item);
        }
        if (contextCreate.data.type === IMPORT_TYPE.IMPORT_ROLLBACK && contextCreate.data.reference_return_type === REFERENCE_RETURN_TYPE.REFERENCE_TYPE_ORDER) {
            contextCreate.data.order_list = contextCreate.data.order_list?.filter(x => x != item);
        }
        if (contextCreate.data.type === IMPORT_TYPE.IMPORT_ROLLBACK && contextCreate.data.reference_return_type === REFERENCE_RETURN_TYPE.REFERENCE_TYPE_EXPORT_BILL) {
            contextCreate.data.rollback_ref_export_list = contextCreate.data.rollback_ref_export_list?.filter(x => x != item);
        }
        if (contextCreate.data.type === IMPORT_TYPE.IMPORT_ROLLBACK && contextCreate.data.reference_return_type === REFERENCE_RETURN_TYPE.REFERENCE_TYPE_PACKAGE) {
            contextCreate.data.package_list = contextCreate.data.package_list?.filter(x => x != item);
        }
        if (contextCreate.data.type === IMPORT_TYPE.IMPORT_ROLLBACK && contextCreate.data.reference_return_type === REFERENCE_RETURN_TYPE.REFERENCE_TYPE_TRANSPORT_CODE) {
            contextCreate.data.tramsport_code_list = contextCreate.data.tramsport_code_list?.filter(x => x != item);
        }
    }

    const addPackageOtherToExportTransitionBill = (packages: any[]) => {
        let indexOther = contextCreate.data.export_list?.findIndex(x => x.type_temp === "other")
        if (indexOther != undefined && indexOther >= 0) {
            contextCreate.data.export_list = contextCreate.data.export_list?.map((obj, index) => {
                if (index == indexOther) {
                    for (let j = 0; j < packages.length; j++) {
                        const element = packages[j];
                        if (!obj.packages?.find(x => x.id == element.id)) {
                            obj.packages = [...obj.packages || [], element];
                        }
                    }
                }
                return obj;
            })
        } else {
            let model = new ExportWarehouseModelExtend();
            model.type_temp = "other";
            model.packages = [...packages]
            contextCreate.data.export_list = [...contextCreate.data.export_list || [], model];
        }
    }
    const addPackageOtherToExportPackingBIll = (packages: any[]) => {
        let indexOther = contextCreate.data.packing_bill_list?.findIndex(x => x.type_temp === "other")
        if (indexOther != undefined && indexOther >= 0) {
            contextCreate.data.packing_bill_list = contextCreate.data.packing_bill_list?.map((obj, index) => {
                if (index == indexOther) {
                    for (let j = 0; j < packages.length; j++) {
                        const element = packages[j];
                        if (!obj.packages?.find(x => x.id == element.id)) {
                            obj.packages = [...obj.packages || [], element];
                        }
                    }
                }
                return obj;
            })
        } else {
            let model = new PackingWarehouseModelExtend();
            model.type_temp = "other";
            model.packages = [...packages]
            contextCreate.data.packing_bill_list = [...contextCreate.data.packing_bill_list || [], model];
        }
    }

    const addPackageOther = (items: any[]) => {
        let itemArray = items?.map(it => {
            let newItem = new PackageImportExtend()
            return Object.assign(newItem, it)
        })
        if (contextCreate.data.type == IMPORT_TYPE.TRANSITION) {
            addPackageOtherToExportTransitionBill(itemArray)
        }
        if (contextCreate.data.type == IMPORT_TYPE.IMPORT_PACK) {
            addPackageOtherToExportPackingBIll(itemArray)
        }
    }
    const readFile = (file) => {
        contextCreate.data.file_product = file;
        setFile(file)
    }
    const removeFile = () => {
        contextCreate.data.file_product = undefined;
        setFile(undefined)
    }

    return <WarehouseImportProductsContext.Provider
        value={{
            ...context,
            addProductOther,
            addPackageOther,
            onDeleteItem,
            addQuantityToProduct,
            readFile,
            file,
            removeFile,
        }}>
        {children}
    </WarehouseImportProductsContext.Provider>
})
export { WarehouseImportProductsProvider };

