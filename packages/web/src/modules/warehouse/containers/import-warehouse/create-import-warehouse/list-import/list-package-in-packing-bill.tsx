import { INVENTORY_IMPORT_STATUS } from "core-model";
import { WarehouseImportProductsContext, WarehouseImportProductsProvider, useCreateImportWarehousesContext } from "core-modules";
import { observer } from "mobx-react";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { BaseListLocal } from "src/based/containers/base-list-local";
import { ItemPackageInPackingBillStep1 } from "src/modules/warehouse/components/create-import-warehouse/items-product/item-package-in-packing-bill-step-1";
import { ItemPackageInPackingBillStep2 } from "src/modules/warehouse/components/create-import-warehouse/items-product/item-package-in-packing-bill-step-2";
import { ItemPackageInPackingBillStep3 } from "src/modules/warehouse/components/create-import-warehouse/items-product/item-package-in-packing-bill-step-3";
import { ItemPackageViewMode } from "src/modules/warehouse/components/create-import-warehouse/items-product/items-at-prduct-view-mode/item-package-view-mode";
import { AddProductContainer } from "../../import-products/add-product-container";
import { ImportFileProductHeader } from "../../import-products/import-file-product-header";
import { TabProductHeaderContainer } from "../../import-products/tab-product-header";
import { ToolbarPackage } from "../tool_bar/toolbar-package";
import { ToobarPackageCheck } from "../tool_bar/toolbar-package-check";


interface IProps {
    checkValidateCallBack?: (calback: () => Promise<boolean>) => void;
}

export const ListPackageInPackingBill = observer(({ checkValidateCallBack }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse');
    const { data } = useCreateImportWarehousesContext();

    const renderHeader = (id) => {
        switch (id) {
            case 1:
                return null;
            case 2:
                return <ImportFileProductHeader />;
            case 3:
                return <ImportFileProductHeader />;
            default:
                return <TabProductHeaderContainer />;
        }
    };

    const renderItem = (step, item, index, context) => {
        if (step === INVENTORY_IMPORT_STATUS.STATUS_NEW) {
            return <ItemPackageInPackingBillStep1 key={index} index={index} item={item} context={context} />;
        }
        if (step === INVENTORY_IMPORT_STATUS.STATUS_IN_PROGRESS) {
            return <ItemPackageInPackingBillStep2 key={index} index={index} item={item} context={context} />;
        }
        if (step === INVENTORY_IMPORT_STATUS.STATUS_FINISHED) {
            return <ItemPackageInPackingBillStep3 key={index} index={index} item={item} context={context} />;
        }
        return null;
    };

    let dataView;
    if (data.isShowListView) {
        dataView = data.packing_bill_list
    } else {
        dataView = data.getpackageForProductViewMode
    }

    const checkStep1 = async () => {
        let isCheck = true
        if (data.packing_bill_list?.length == 0) {
            isCheck = false
        }
        return isCheck
    }

    const checkStep2 = async () => {
        let isCheck = true
        data.packing_bill_list?.forEach(bill => {
            bill.packages?.forEach(item => {
                item.erorrQuality = undefined
                if (item.quality == "" || item.quality == null || item.quality == undefined) {
                    isCheck = false
                    item.erorrQuality = "eror_quality_enter"
                }
            })
        })
        return isCheck
    }

    const onCheck = async () => {
        if (data.step == 1) {
            return await checkStep1();
        }
        if (data.step == 2) {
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
                headerTable={data.step == INVENTORY_IMPORT_STATUS.STATUS_IN_PROGRESS && data.isShowListView && <ToobarPackageCheck context={WarehouseImportProductsContext} />}
                renderItem={(item, index) => {
                    if (data.isShowListView) {
                        return renderItem(data?.step, item, index, WarehouseImportProductsContext)
                    }
                    if (!data.isShowListView) {
                        return <ItemPackageViewMode key={index} index={index} item={item} parent={item} />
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
                renderToolbar={
                    data.step == INVENTORY_IMPORT_STATUS.STATUS_NEW && !data.onlyWithRefPackingBill && data.packing_bill_list && data.packing_bill_list.length > 0 && <ToolbarPackage
                        context={WarehouseImportProductsContext}
                    />}
                label={t('product') || ''}
            />
        </WarehouseImportProductsProvider>
    );
})