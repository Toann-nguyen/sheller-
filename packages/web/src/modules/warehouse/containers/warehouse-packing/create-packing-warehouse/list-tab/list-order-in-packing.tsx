import { WarehousePackingProductsContext, WarehousePackingProductsProvider, useCreatePackingWarehousesContext } from "core-modules";
import { PackingStatus } from "core-server";
import { observer } from "mobx-react";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { BaseListLocal } from "src/based/containers/base-list-local";
import { ItemOrderInPacking } from "src/modules/warehouse/components/warehouse-packing/create-warehouse-packing/item-packing-in-create/item-order-in-packing";
import { ItemOrderInPackingStep2 } from "src/modules/warehouse/components/warehouse-packing/create-warehouse-packing/item-packing-in-create/item-order-in-packing-step-2";
import { ItemOrderInPackingStep3 } from "src/modules/warehouse/components/warehouse-packing/create-warehouse-packing/item-packing-in-create/item-order-in-packing-step-3";
import { ItemOrderInPackingStep4 } from "src/modules/warehouse/components/warehouse-packing/create-warehouse-packing/item-packing-in-create/item-order-in-packing-step-4";
import { ItemOrderInPackingStep5 } from "src/modules/warehouse/components/warehouse-packing/create-warehouse-packing/item-packing-in-create/item-order-in-packing-step-5";
import { ItemProductView } from "src/modules/warehouse/components/warehouse-packing/create-warehouse-packing/item-packing-in-create/item-product-view";
import { ToolbarCheck } from "./toolbar/toolbar-check";

interface IProps {
    checkValidateCallBack: (calback: () => Promise<boolean>) => void;
}
export const ListOrderInPacking = observer(({ checkValidateCallBack }: IProps) => {
    const { data, } = useCreatePackingWarehousesContext();
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    let dataView: any = data.step >= 3 ? [...data.data_package] : data.order_selected;
    if (!data.isShowOrder) {
        dataView = data.dataProducts;
    }

    const checkStep2 = async () => {
        let isCheck = true;
        for (let index = 0; index < data.order_selected.length; index++) {
            const element = data.order_selected[index];
            if (element.sales_order_items && element.sales_order_items.length > 0) {
                for (let i = 0; i < element.sales_order_items.length; i++) {
                    const temp = element.sales_order_items[i];
                    for (let k = 0; k < temp.qty_packing.length; k++) {
                        const qty_packing = temp.qty_packing[k]
                        if (qty_packing.qty! > 0) {
                            temp.isValidated = false;
                            isCheck = false;
                        } else {
                            temp.isValidated = true;
                        }
                    }
                }
            }
        }
        return isCheck;
    }

    const checkStep3 = async () => {
        let isCheck = true;
        for (let index = 0; index < data.data_package.length; index++) {
            const element = data.data_package[index];
            if (element.products && element.products.length > 0) {
                for (let i = 0; i < element.products.length; i++) {
                    const temp = element.products[i];
                    for (let k = 0; k < temp.real_qty!.length; k++) {
                        const real_qty = temp.real_qty![k];
                        const qty_in_pack = temp.qty_in_pack.find(
                            (item) => item.counting_unit_name === real_qty.counting_unit_name
                        );
                        if (
                            !qty_in_pack ||
                            real_qty.qty !== qty_in_pack.qty ||
                            !temp.quality || temp.quality == ""
                        ) {
                            temp.isValidated = false;
                            isCheck = false;
                        } else {
                            temp.isValidated = true;
                        }
                    }
                }
            }
        }
        return isCheck;
    }

    const checkStep4 = async () => {
        let isCheck = true;
        for (let index = 0; index < data.data_package.length; index++) {
            const element = data.data_package[index];
            if (!element.config || !element.config.id_template || !element.config.weight || element.packing_status != PackingStatus.STATUS_COMPLETED) {
                isCheck = false;
                element.isValidated = false;
            } else {
                element.isValidated = true;
            }
        }
        return isCheck;
    }

    const onCheck = async () => {
        if (data.step === 1) {
            return true;
        }
        if (data.step === 2) {
            return await checkStep2()
        }
        if (data.step === 3) {
            return await checkStep3();
        }
        if (data.step === 4) {
            return await checkStep4();
        }
        return false;
    }

    useEffect(() => {
        checkValidateCallBack(onCheck);
    }, [data.step])

    console.log('data.order_selected', data.data_package)

    return <WarehousePackingProductsProvider data={dataView}>
        <BaseListLocal
            // header={renderHeader(data?.step)}
            context={WarehousePackingProductsContext}
            headerTable={(data.step == 2 || data.step == 3 || data.step == 4) && <ToolbarCheck />}
            renderItem={(item, index) => {
                if (data.isShowOrder) {
                    if (data.step === 1) {
                        return <ItemOrderInPacking item={item} key={index} />
                    }
                    if (data.step == 2) {
                        return <ItemOrderInPackingStep2 item={item} key={Math.random()} />
                    }
                    if (data.step == 3) {
                        return <ItemOrderInPackingStep3 item={item} key={Math.random()} />
                    }
                    if (data.step == 4) {
                        return <ItemOrderInPackingStep4 item={item} key={Math.random()} />
                    }
                    if (data.step == 5) {
                        return <ItemOrderInPackingStep5 item={item} key={index} />
                    }
                    return null;
                } else {
                    return <ItemProductView item={item} key={index} />
                }
            }
            }
            label={t('product') || ''}
        // createItem={
        //     data?.step === 1 && (
        //         <AddProductContainer context={WarehouseExportProductsContext} />
        //     )
        // }
        />
    </WarehousePackingProductsProvider>
})