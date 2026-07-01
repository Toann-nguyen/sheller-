
import { REFERENCE_RETURN_TYPE, TRANSFER_TYPE } from "core-model";
import { useDetailImportWarehousesContext } from "core-modules";
import { IMPORT_TYPE } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { IconBase } from "web-components";
import { DetailPackageTransition } from "./list-product/package-transition";
import { PackingBill } from "./list-product/packing-bill";
import { DetailProductsTransition } from "./list-product/products-transition";
import { PurchaseOrder } from "./list-product/purchase-orders";
import { ReferenceByOrder } from "./list-product/reference-by-order";
import { ReferenceByExportBill } from "./list-product/renference-by-export-bill";
import { ReferenceByPackage } from "./list-product/renference-by-package";
import { ReferenceByTransportCode } from "./list-product/renference-by-tranport-code";
;

export const ListProductTab = observer(() => {
    const { detail } = useDetailImportWarehousesContext();
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    return <div>
        {detail.type === IMPORT_TYPE.TRANSITION && detail.transfer_type == TRANSFER_TYPE.PRODUCT &&
           <DetailProductsTransition />
        }
        {detail.type === IMPORT_TYPE.TRANSITION && detail.transfer_type == TRANSFER_TYPE.PACKAGE &&
            <DetailPackageTransition />
        }

        {detail.type === IMPORT_TYPE.IMPORT_PERIODICAL &&
            <PurchaseOrder />
        }
        {detail.type === IMPORT_TYPE.IMPORT_PACK &&
            <PackingBill />
        }
        {detail.type === IMPORT_TYPE.IMPORT_ROLLBACK && detail.reference_return_type === REFERENCE_RETURN_TYPE.REFERENCE_TYPE_ORDER &&
            <ReferenceByOrder />
        }
        {detail.type === IMPORT_TYPE.IMPORT_ROLLBACK && detail.reference_return_type === REFERENCE_RETURN_TYPE.REFERENCE_TYPE_TRANSPORT_CODE &&
            <ReferenceByTransportCode />
        }
        {detail.type === IMPORT_TYPE.IMPORT_ROLLBACK && detail.reference_return_type === REFERENCE_RETURN_TYPE.REFERENCE_TYPE_PACKAGE &&
            <ReferenceByPackage />
        }
        {detail.type === IMPORT_TYPE.IMPORT_ROLLBACK && detail.reference_return_type === REFERENCE_RETURN_TYPE.REFERENCE_TYPE_EXPORT_BILL &&
            <ReferenceByExportBill />
        }
        {!detail.type &&
            <div className="w-full h-full text-gray-500 flex flex-col justify-center items-center py-10">
                <IconBase icon="product-outline" size={40} color="currentColor" />
                <span>{t("empty_product")}</span>
            </div>
        }
    </div>
})