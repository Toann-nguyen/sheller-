import { WarehousePackingProductsContext, WarehousePackingProductsProvider, useCreatePackingWarehousesContext } from "core-modules";
import { PackingStatus } from "core-server";
import { observer } from "mobx-react";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { BaseListLocal } from "src/based/containers/base-list-local";
import { AddProductContainer } from "src/modules/warehouse/components/warehouse-packing/create-warehouse-packing/item-packing-in-combo/add-product-container";
import { ItemNewProductPackingStep1 } from "src/modules/warehouse/components/warehouse-packing/create-warehouse-packing/item-packing-in-new-product/item-new-product-packing-step1";
import { ItemNewProductPackingStep2 } from "src/modules/warehouse/components/warehouse-packing/create-warehouse-packing/item-packing-in-new-product/item-new-product-packing-step2";
import { ItemNewProductPackingStep3 } from "src/modules/warehouse/components/warehouse-packing/create-warehouse-packing/item-packing-in-new-product/item-new-product-packing-step3";
import { ItemNewProductPackingStep4 } from "src/modules/warehouse/components/warehouse-packing/create-warehouse-packing/item-packing-in-new-product/item-new-product-packing-step4";
import { ItemNewProductPackingStep5 } from "src/modules/warehouse/components/warehouse-packing/create-warehouse-packing/item-packing-in-new-product/item-new-product-packing-step5";
import { ItemProductView } from "src/modules/warehouse/components/warehouse-packing/create-warehouse-packing/item-packing-in-new-product/item-product-view";
import { ToolbarCheckNewProduct } from "./toolbar/toolbar-check-new-product";
import { ToolbarNewProduct } from "./toolbar/toolbar-new-product";
interface IProps {
    checkValidateCallBack: (calback: () => Promise<boolean>) => void;
}
export const ListNewProductInPacking = observer(({ checkValidateCallBack }: IProps) => {
    const { data, } = useCreatePackingWarehousesContext();
    const [t, i18n, ready] = useTranslation('warehouse-packing', { keyPrefix: 'create_packing' });
    let dataView: any = data.dataNewProduct;
    if (!data.isShowOrder) {
        dataView = data.dataProductNew;
    }
    const checkStep2 = async () => {
        let isCheck = true;
        for (let index = 0; index < data.dataNewProduct.length; index++) {
            const element = data.dataNewProduct[index];
            if (element.products && element.products.length > 0) {
                for (let i = 0; i < element.products.length; i++) {
                    const temp = element.products[i];
                    if (!temp.config || !temp.config.id_template) {
                        temp.isValidated = false;
                        isCheck = false;
                    } else {
                        temp.isValidated = true;
                    }
                }
            }
        }
        return isCheck;
    }

    const checkStep3 = async () => {
        let isCheck = true;
        for (let index = 0; index < data.dataNewProduct.length; index++) {
            const element = data.dataNewProduct[index];
            if (element.products && element.products.length > 0) {
                for (let i = 0; i < element.products.length; i++) {
                    const temp = element.products[i];
                    for (let j = 0; j < temp.ingredient_products.length; j++) {
                        const tempI = temp.ingredient_products[j];
                        for (let k = 0; k < tempI.real_qty.length; k++) {
                            const real_qty = tempI.real_qty[k];
                            const expected_qty = tempI.expected_qty.find(
                                (item) => item.counting_unit_name === real_qty.counting_unit_name
                            );
                            if (
                                !expected_qty ||
                                real_qty.qty !== expected_qty.qty ||
                                !tempI.quality || tempI.quality == ""
                            ) {
                                tempI.isValidated = false;
                                isCheck = false;
                            } else {
                                tempI.isValidated = true;
                            }
                        }
                    }
                }
            }
        }
        return isCheck;
    };

    const checkStep4 = async () => {
        let isCheck = true;
        for (let index = 0; index < data.dataNewProduct.length; index++) {
            const element = data.dataNewProduct[index];
            if (element.products && element.products.length > 0) {
                for (let i = 0; i < element.products.length; i++) {
                    const temp = element.products[i];
                    if (temp.packing_status != PackingStatus.STATUS_COMPLETED) {
                        temp.isValidated = false;
                        isCheck = false;
                    } else {
                        temp.isValidated = true;
                    }
                }
            }
        }
        return isCheck;
    }
    const checkStep1 = async () => {
        let isCheck = true;
        if (data.dataNewProduct.length === 0) {
            isCheck = false;
        }
        for (let index = 0; index < data.dataNewProduct.length; index++) {
            const element = data.dataNewProduct[index];
            if (element.products && element.products.length > 0) {
                for (let i = 0; i < element.products.length; i++) {
                    const temp = element.products[i];
                    for (let k = 0; k < temp.qty_product.length; k++) {
                        const qty = temp.qty_product[k]
                        if (qty.qty! <= 0) {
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

    const onCheck = async () => {
        if (data.step === 1) {
            return await checkStep1();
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
    return <WarehousePackingProductsProvider
        data={dataView}
    >
        <BaseListLocal
            context={WarehousePackingProductsContext}
            renderToolbar={data.step === 1 && <ToolbarNewProduct context={WarehousePackingProductsContext} />}
            headerTable={data.isShowOrder && (data.step == 2 || data.step == 3 || data.step == 4) && <ToolbarCheckNewProduct />}
            renderItem={(item, index) => {
                if (data.isShowOrder) {
                    if (data.step === 1) {
                        return <ItemNewProductPackingStep1 item={item} key={Math.random()} />
                    } else if (data.step === 2) {
                        return <ItemNewProductPackingStep2 item={item} key={index} />
                    } else if (data.step === 3) {
                        return <ItemNewProductPackingStep3 item={item} key={index} />
                    } else if (data.step === 4) {
                        return <ItemNewProductPackingStep4 item={item} key={index} />
                    } else if (data.step === 5) {
                        return <ItemNewProductPackingStep5 item={item} key={index} />
                    }

                    return null;
                }
                return <ItemProductView item={item} key={index} />
            }
            }
            label={t('product') || ''}
            createItem={
                data?.step === 1 && (
                    <div className="flex flex-col justify-center items-center relative">
                        <AddProductContainer context={WarehousePackingProductsContext} />
                        {data.isValidation && data.dataComboProduct.length === 0 &&
                            <span className="text-sm text-red-300 bottom-8 absolute">{t("error_select_combo")}</span>
                        }
                    </div>
                )
            }
        />
    </WarehousePackingProductsProvider>
})