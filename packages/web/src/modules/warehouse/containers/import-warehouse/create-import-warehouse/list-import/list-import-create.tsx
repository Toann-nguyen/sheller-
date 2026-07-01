
import { REFERENCE_RETURN_TYPE, TRANSFER_TYPE, WAREHOUSE_PACKING_TYPE } from "core-model";
import { useCreateImportWarehousesContext } from "core-modules";
import { IMPORT_TYPE } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { IconBase } from "web-components";
import { ListPackageInPackingBill } from "./list-package-in-packing-bill";
import { ListPackageRefByExportBill } from "./list-package-ref-by-export-bill";
import { ListPackageTransition } from "./list-package-transition";
import { ListProductReferenceByExportBill } from "./list-product-ref-by-export-bill";
import { ListProductReferenceByOrder } from "./list-product-ref-by-order";
import { ListProductReferenceByPackage } from "./list-product-ref-by-package";
import { ListProductReferenceByTransportCode } from "./list-product-ref-by-transport-code";
import { ListProductPackingBill } from "./list-products-packing-bill";
import { ListProductsPurchaseOrder } from "./list-products-purchase-order";
import { ListProductsTransition } from "./list-products-transition";

interface Iprops {
    checkValidateCallBack?: (calback: () => Promise<boolean>) => void;
}

export const ListImportCreate = observer(({ checkValidateCallBack }: Iprops) => {
    const { data } = useCreateImportWarehousesContext();
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    return <div>
        {data.type === IMPORT_TYPE.IMPORT_PERIODICAL &&
            <ListProductsPurchaseOrder checkValidateCallBack={checkValidateCallBack} />
        }
        {data.type === IMPORT_TYPE.TRANSITION && data.transfer_type == TRANSFER_TYPE.PRODUCT &&
            <ListProductsTransition checkValidateCallBack={checkValidateCallBack} />
        }
        {data.type === IMPORT_TYPE.TRANSITION && data.transfer_type == TRANSFER_TYPE.PACKAGE &&
            <ListPackageTransition checkValidateCallBack={checkValidateCallBack} />
        }
        {data.type === IMPORT_TYPE.IMPORT_PACK && (data.packing_reason_type == WAREHOUSE_PACKING_TYPE.COMBO || data.packing_reason_type == WAREHOUSE_PACKING_TYPE.NEW_PRODUCT) &&
            <ListProductPackingBill checkValidateCallBack={checkValidateCallBack} />
        }
        {data.type === IMPORT_TYPE.IMPORT_PACK && data.packing_reason_type == WAREHOUSE_PACKING_TYPE.ORDER &&
            <ListPackageInPackingBill checkValidateCallBack={checkValidateCallBack} />
        }
        {data.type === IMPORT_TYPE.IMPORT_ROLLBACK && data.reference_return_type === REFERENCE_RETURN_TYPE.REFERENCE_TYPE_ORDER &&
            <ListProductReferenceByOrder checkValidateCallBack={checkValidateCallBack} />
        }
        {data.type === IMPORT_TYPE.IMPORT_ROLLBACK && data.reference_return_type === REFERENCE_RETURN_TYPE.REFERENCE_TYPE_TRANSPORT_CODE &&
            <ListProductReferenceByTransportCode checkValidateCallBack={checkValidateCallBack} />
        }
        {data.type === IMPORT_TYPE.IMPORT_ROLLBACK && data.reference_return_type === REFERENCE_RETURN_TYPE.REFERENCE_TYPE_PACKAGE &&
            <ListProductReferenceByPackage checkValidateCallBack={checkValidateCallBack} />
        }
        {data.type === IMPORT_TYPE.IMPORT_ROLLBACK && data.reference_return_type === REFERENCE_RETURN_TYPE.REFERENCE_TYPE_EXPORT_BILL && data.transfer_type == TRANSFER_TYPE.PRODUCT &&
            <ListProductReferenceByExportBill checkValidateCallBack={checkValidateCallBack} />
        }
        {data.type === IMPORT_TYPE.IMPORT_ROLLBACK && data.reference_return_type === REFERENCE_RETURN_TYPE.REFERENCE_TYPE_EXPORT_BILL && data.transfer_type == TRANSFER_TYPE.PACKAGE &&
            <ListPackageRefByExportBill checkValidateCallBack={checkValidateCallBack} />
        }
        {/* {data.type === IMPORT_TYPE.IMPORT_ROLLBACK && data.reference_return_type === REFERENCE_RETURN_TYPE.REFERENCE_TYPE_EXPORT_BILL && 
            <ListPackageRefByExportBill />
        } */}
        {!data.type &&
            <div className="w-full h-full text-gray-500 flex flex-col justify-center items-center py-10">
                <IconBase icon="product-outline" size={40} color="currentColor" />
                <span>{t("not_product_yet")}</span>
            </div>
        }
    </div>
})