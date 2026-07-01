import { INVENTORY_IMPORT_STATUS } from "core-model";
import { WarehouseImportProductsContext, WarehouseImportProductsProvider, useCreateImportWarehousesContext } from "core-modules";
import { ProductImportExtends } from "core-server";
import { observer } from "mobx-react";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { BaseListLocal } from "src/based/containers/base-list-local";
import { ItemProductInTransportCodeStep1 } from "src/modules/warehouse/components/create-import-warehouse/items-product/item-product-in-transport-code-step-1 ";
import { ItemProductInTransportCodeStep2 } from "src/modules/warehouse/components/create-import-warehouse/items-product/item-product-in-transport-code-step-2";
import { ItemProductInTransportCodeStep3 } from "src/modules/warehouse/components/create-import-warehouse/items-product/item-product-in-transport-code-step-3";
import { SubItemInReffectBillStep1 } from "src/modules/warehouse/components/create-import-warehouse/items-product/items-at-prduct-view-mode/sub-item-in-referrence-bill-step1";
import { SubItemInReffectBillStep2 } from "src/modules/warehouse/components/create-import-warehouse/items-product/items-at-prduct-view-mode/sub-item-in-referrence-bill-step2";
import { AddProductContainer } from "../../import-products/add-product-container";
import { ImportFileProductHeader } from "../../import-products/import-file-product-header";
import { ToolbarProductCheck } from "../tool_bar/toolbar-product-check";

interface IProps {
    checkValidateCallBack?: (calback: () => Promise<boolean>) => void;
}

export const ListProductReferenceByTransportCode = observer(({ checkValidateCallBack }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse');
    const { data } = useCreateImportWarehousesContext();

    let dataView;
    if (data.isShowListView) {
        dataView = data.tramsport_code_list
    } else {
        dataView = data.getProductForProductViewMmode
    }

    const renderHeader = (id) => {
        switch (id) {
            case 1:
                return null;
            case 2:
                return <ImportFileProductHeader />;
            default:
                return null;
        }
    };

    const renderItem = (step, item, index, context) => {
        if (step === INVENTORY_IMPORT_STATUS.STATUS_NEW) {
            return <ItemProductInTransportCodeStep1 key={index} index={index} item={item} context={context} />;
        }
        if (step === INVENTORY_IMPORT_STATUS.STATUS_IN_PROGRESS) {
            return <ItemProductInTransportCodeStep2 key={index} index={index} item={item} context={context} />;
        }
        if (step === INVENTORY_IMPORT_STATUS.STATUS_FINISHED) {
            return <ItemProductInTransportCodeStep3 key={index} index={index} item={item} context={context} />;
        }
        return null;
    };

    const renderProductItem = (step, item, index, context) => {
        if (step === INVENTORY_IMPORT_STATUS.STATUS_NEW) {
            return <SubItemInReffectBillStep1 key={index} index={index} item={item} context={context} />;
        }
        if (step !== INVENTORY_IMPORT_STATUS.STATUS_NEW) {
            return <SubItemInReffectBillStep2 key={index} index={index} item={item} />;
        }
        return null;
    };

    const checkMatchQuantity = (item: ProductImportExtends) => {
        let check = false
        if (item.real_quanity && item.expected_quantity) {
            check = item.real_quanity?.every((real, index) => real.quantity == item.expected_quantity![index].quantity)
        }
        return check
    }

    const checkStep1 = async () => {
        let isCheck = true
        if (data.tramsport_code_list && data.tramsport_code_list?.length == 0) {
            isCheck = false
        }
        data.tramsport_code_list?.forEach(bill => {
            bill.products?.forEach(item => {
                item.errorMinLength = undefined
                if (item.expected_quantity?.length == 0) {
                    isCheck = false
                    item.errorMinLength = "error_unit_compound"
                }
            })
        })
        return isCheck
    }

    const checkStep2 = async () => {
        let isCheck = true
        data.tramsport_code_list?.forEach(bill => {
            bill.products?.forEach(item => {
                item.errorNotMatchQuantity = undefined
                item.erorrQuality = undefined
                if (!checkMatchQuantity(item)) {
                    isCheck = false
                    item.errorNotMatchQuantity = "error_not_match_quantity"
                }
                if (item.quality == "" || item.quality == null || item.quality == undefined) {
                    isCheck = false
                    item.erorrQuality = "eror_quality_enter"
                }
            })
        })
        return isCheck
    }

    const onCheck = async () => {
        if (data.step == INVENTORY_IMPORT_STATUS.STATUS_NEW) {
            return await checkStep1();
        }
        if (data.step == INVENTORY_IMPORT_STATUS.STATUS_IN_PROGRESS) {
            return await checkStep2();
        }
        return false
    }

    useEffect(() => {
        checkValidateCallBack && checkValidateCallBack(onCheck)
    }, [data.step])

    return (
        <WarehouseImportProductsProvider data={dataView}>
            <BaseListLocal
                header={renderHeader(data?.step)}
                context={WarehouseImportProductsContext}
                headerTable={data.step == INVENTORY_IMPORT_STATUS.STATUS_IN_PROGRESS && data.isShowListView &&
                    <ToolbarProductCheck context={WarehouseImportProductsContext} />
                }
                renderItem={(item, index) => {
                    if (data.isShowListView) {
                        return renderItem(data?.step, item, index, WarehouseImportProductsContext)
                    }
                    if (!data.isShowListView) {
                        return renderProductItem(data?.step, item, index, WarehouseImportProductsContext)
                    }
                    return null
                }}
                createItem={
                    data?.step === INVENTORY_IMPORT_STATUS.STATUS_NEW && (
                        <AddProductContainer context={WarehouseImportProductsContext}
                            hideButton
                        />
                    )
                }
                label={t('product') || ''}
            />
        </WarehouseImportProductsProvider>
    );
})