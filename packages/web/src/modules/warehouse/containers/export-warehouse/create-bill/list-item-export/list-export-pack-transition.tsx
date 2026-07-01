import { INVENTORY_EXPORT_STATUS } from "core-model";
import { WarehouseExportProductsContext, WarehouseExportProductsProvider, useCreateExportWarehousesContext } from "core-modules";
import { observer } from "mobx-react";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { BaseListLocal } from "src/based/containers/base-list-local";
import { ItemPackageTransitionView } from "src/modules/warehouse/components/export-warehouse/create-items/export-options/items/item-for-product-view-mode/item-package-transition-view";
import { ItemPackageTransitionExport } from "src/modules/warehouse/components/export-warehouse/create-items/export-options/items/item-for-transition/item-package-transition";
import { ItemPackageTransitionExportChecking } from "src/modules/warehouse/components/export-warehouse/create-items/export-options/items/item-for-transition/item-package-transition-checking";
import { ItemPackageTransitionExportDone } from "src/modules/warehouse/components/export-warehouse/create-items/export-options/items/item-for-transition/item-package-transition-done";
import { UploadFilePacking } from "src/modules/warehouse/components/export-warehouse/create-items/upload-file-packing";
import { AddPackageContainer } from "./add-package-container";
import { ToolbarSelectByTab } from "./toolbar/toolbar-compound";
import { ToolbarListTransitionPackageCheck } from "./toolbar/toolbar-transition-package-check";

interface Iprops {
    checkValidateCallBack?: (calback: () => Promise<boolean>) => void;
}

export const ListExportPackTransition = observer(({ checkValidateCallBack }: Iprops) => {
    const { data } = useCreateExportWarehousesContext();
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });

    let dataView
    if (data.isShowOrder) {
        dataView = data.data_transfer
    } else {
        dataView = data.dataPackageFromTransition
    }

    const renderHeader = (id) => {
        switch (id) {
            case 1:
                return null;
            case 2:
                return <UploadFilePacking />;
            default:
                return null;
        }
    };

    const renderItem = (step, item, index) => {
        if (step == INVENTORY_EXPORT_STATUS.STATUS_NEW) {
            return <ItemPackageTransitionExport item={item} index={index} />
        }
        if (step == INVENTORY_EXPORT_STATUS.STATUS_IN_PROGRESS) {
            return <ItemPackageTransitionExportChecking key={Math.random()} item={item} index={index} />
        }
        if (step == INVENTORY_EXPORT_STATUS.STATUS_FINISHED) {
            return <ItemPackageTransitionExportDone item={item} index={index} />
        }
        return null
    }

    const checkStep1 = async () => {
        let isCheck = true
        if (data.data_transfer.length == 0) {
            isCheck = false
        }
        return isCheck
    }

    const checkStep2 = async () => {
        let isCheck = true
        data.data_transfer.forEach(bill => {
            bill.items?.forEach(item => {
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
        <WarehouseExportProductsProvider data={dataView}>
            <BaseListLocal
                header={renderHeader(data?.step)}
                headerTable={data.step === INVENTORY_EXPORT_STATUS.STATUS_IN_PROGRESS && data.isShowOrder && <ToolbarListTransitionPackageCheck />}
                renderToolbar={!data.onlyWithTransfer && data.step === INVENTORY_EXPORT_STATUS.STATUS_NEW && <ToolbarSelectByTab
                    context={WarehouseExportProductsContext}
                />}
                createItem={data.step === INVENTORY_EXPORT_STATUS.STATUS_NEW && <AddPackageContainer context={WarehouseExportProductsContext} />}
                renderItem={(item, index) => {
                    if (data.isShowOrder) {
                        return renderItem(data.step, item, index)
                    } else {
                        return <ItemPackageTransitionView item={item} index={index} key={index} />
                    }
                }
                }
                context={WarehouseExportProductsContext}
                label={t('package') || ''}
            />
        </WarehouseExportProductsProvider>
    )
})