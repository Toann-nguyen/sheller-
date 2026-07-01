import { INVENTORY_EXPORT_STATUS } from "core-model";
import { WarehouseExportProductsContext, WarehouseExportProductsProvider, useCreateExportWarehousesContext } from "core-modules";
import { observer } from "mobx-react";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { BaseListLocal } from "src/based/containers/base-list-local";
import { ItemPackageViewVersion1 } from "src/modules/warehouse/components/export-warehouse/create-items/export-options/items/item-for-product-view-mode/item-package-view-version-1";
import { ItemPackage } from "src/modules/warehouse/components/export-warehouse/create-items/export-options/items/item-for-shipping-partner/item-package";
import { ItemPackageChecking } from "src/modules/warehouse/components/export-warehouse/create-items/export-options/items/item-for-shipping-partner/item-package-checking";
import { ItemPackageDone } from "src/modules/warehouse/components/export-warehouse/create-items/export-options/items/item-for-shipping-partner/item-package-done";
import { UploadFilePacking } from "src/modules/warehouse/components/export-warehouse/create-items/upload-file-packing";
import { AddPackageContainer } from "./add-package-container";
import { ToolbarPackage } from "./toolbar/toolbar-package";
import { ToolbarPackageCheck } from "./toolbar/toolbar-package-check";

interface Iprops {
    checkValidateCallBack?: (calback: () => Promise<boolean>) => void;
}

export const ListExportForShippingPartner = observer(({ checkValidateCallBack }: Iprops) => {
    const { data } = useCreateExportWarehousesContext();
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });

    let dataView
    if (data.isShowOrder) {
        dataView = data.packages
    } else {
        dataView = data.dataOrderFromExportForShippingPartner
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
            return <ItemPackage item={item} index={index} key={index} />
        }
        if (step == INVENTORY_EXPORT_STATUS.STATUS_IN_PROGRESS) {
            return <ItemPackageChecking item={item} index={index} key={index} />
        }
        if (step == INVENTORY_EXPORT_STATUS.STATUS_FINISHED) {
            return <ItemPackageDone item={item} index={index} key={index} />
        }
        return null
    }


    const checkStep1 = async () => {
        let isCheck = true
        if (data.packages.length == 0) {
            isCheck = false
        }
        return isCheck
    }

    const checkStep2 = async () => {
        let isCheck = true
        data.packages.forEach(item => {
            item.erorrQuality = undefined
            if (item.quality == "" || item.quality == null || item.quality == undefined) {
                isCheck = false
                item.erorrQuality = "eror_quality_enter"
            }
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
                headerTable={data.step === INVENTORY_EXPORT_STATUS.STATUS_IN_PROGRESS && <ToolbarPackageCheck />}
                renderToolbar={data.step == INVENTORY_EXPORT_STATUS.STATUS_NEW && data.ship_by_vendor_info && <ToolbarPackage context={WarehouseExportProductsContext} />}
                createItem={<AddPackageContainer context={WarehouseExportProductsContext} />}
                renderItem={(item, index) => {
                    if (data.isShowOrder) {
                        return renderItem(data.step, item, index)
                    } else {
                        return <ItemPackageViewVersion1 item={item} index={index} key={index} />
                    }
                }}
                context={WarehouseExportProductsContext}
                label={t('package') || ''}
            />
        </WarehouseExportProductsProvider>
    )
})