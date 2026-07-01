import { REFERENCE_SUBTAB, REFERENCE_TYPE } from "core-model";
import { useDetailExportContext } from "core-modules";
import { EXPORT_TYPE, EXPORT_TYPE_OPTION } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
import { ListForCustomer } from "./list-for-customer";
import { ListForShippingPartner } from "./list-for-shipping-partner";
import { ListPackTransition } from "./list-pack-transition";
import { ListPackingRefByOrder } from "./list-packing-ref-by-order";
import { ListPackingRefByPackingBill } from "./list-packing-ref-by-packing-bill";
import { ListPackingRefByReqPackingBill } from "./list-packing-ref-by-req-packing-bill";
import { ListDetailExportProductFixOther } from "./list-product-other";
import { ListProductTransition } from "./list-product-transition";

export const ListDetailExportProduct = observer(() => {
    const { detail } = useDetailExportContext();
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    return <div className="py-3">
        {detail.type === EXPORT_TYPE.TRANSITION && detail.reference_subtab === REFERENCE_SUBTAB.TRANSFER_REASON_TYPE_PRODUCT &&
            <ListProductTransition />
        }
        {detail.type === EXPORT_TYPE.TRANSITION && detail.reference_subtab === REFERENCE_SUBTAB.TRANSFER_REASON_TYPE_PACKAGE &&
            <ListPackTransition />
        }
        {(detail.type === EXPORT_TYPE.OTHER || detail.type === EXPORT_TYPE.FIX_OTHER) &&
            <ListDetailExportProductFixOther />
        }
        
        {detail.type === EXPORT_TYPE.CUSTOMER && detail.option_type === EXPORT_TYPE_OPTION.CUSTOMER &&
            <ListForCustomer />
        }
        {detail.type === EXPORT_TYPE.CUSTOMER && detail.option_type === EXPORT_TYPE_OPTION.SHIPPING &&
            <ListForShippingPartner />
        }
        {detail.type === EXPORT_TYPE.PACKING && detail.reference_type.includes(REFERENCE_TYPE.REFERENCE_TYPE_ORDER) &&
            <ListPackingRefByOrder />
        }
        {detail.type === EXPORT_TYPE.PACKING && detail.reference_type.includes(REFERENCE_TYPE.REFERENCE_TYPE_REQUEST_PACKING) &&
            <ListPackingRefByReqPackingBill />
        }
        {detail.type === EXPORT_TYPE.PACKING && detail.reference_type.includes(REFERENCE_TYPE.REFERENCE_TYPE_PACKING) &&
            <ListPackingRefByPackingBill />
        }
        {detail.type == undefined &&
            <div className="w-full h-[250px] space-y-2 flex flex-col justify-center items-center">
                <IconBase icon="product" size={80} color={Colors.gray[300]} />
                <span className="text-lmd text-gray-300 mb-[6px]">{t('empty_product')}</span>
            </div>}
    </div>
})