import { REFERENCE_SUBTAB, REFERENCE_TYPE } from "core-model";
import { useCreateExportWarehousesContext } from "core-modules";
import { EXPORT_TYPE, EXPORT_TYPE_OPTION, } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
import { ListExportForCustomer } from "./list-export-for-customer";
import { ListExportForShippingPartner } from "./list-export-for-shipping-partner";
import { ListExportPackTransition } from "./list-export-pack-transition";
import { ListExportPackingRefByOrder } from "./list-export-packing-ref-by-order";
import { ListExportPackingRefByPackingBill } from "./list-export-packing-ref-by-packing-bill";
import { ListExportPackingRefByRequestPackingBill } from "./list-export-packing-ref-by-request-packing-bill";
import { ListExportProductFixOther } from "./list-export-product-fix-other";
import { ListExportProductTransition } from "./list-export-product-transition";

interface Iporps {
    checkValidateCallBack?: (calback: () => Promise<boolean>) => void;
}

export const ListExport = observer((porps: Iporps) => {
    const { data } = useCreateExportWarehousesContext();
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    return <div>
        {data.type === EXPORT_TYPE.TRANSITION && data.reference_subtab === REFERENCE_SUBTAB.TRANSFER_REASON_TYPE_PRODUCT &&
            <ListExportProductTransition checkValidateCallBack={porps.checkValidateCallBack} />
        }
        {data.type === EXPORT_TYPE.TRANSITION && data.reference_subtab === REFERENCE_SUBTAB.TRANSFER_REASON_TYPE_PACKAGE &&
            <ListExportPackTransition checkValidateCallBack={porps.checkValidateCallBack} />
        }
        {data.type === EXPORT_TYPE.CUSTOMER && data.option_type === EXPORT_TYPE_OPTION.CUSTOMER &&
            <ListExportForCustomer checkValidateCallBack={porps.checkValidateCallBack} />
        }
        {data.type === EXPORT_TYPE.CUSTOMER && data.option_type === EXPORT_TYPE_OPTION.SHIPPING &&
            <ListExportForShippingPartner checkValidateCallBack={porps.checkValidateCallBack} />
        }
        {data.type === EXPORT_TYPE.PACKING && data.reference_type.includes(REFERENCE_TYPE.REFERENCE_TYPE_ORDER) &&
            <ListExportPackingRefByOrder checkValidateCallBack={porps.checkValidateCallBack} />
        }
        {data.type === EXPORT_TYPE.PACKING && data.reference_type.includes(REFERENCE_TYPE.REFERENCE_TYPE_REQUEST_PACKING) &&
            <ListExportPackingRefByRequestPackingBill checkValidateCallBack={porps.checkValidateCallBack} />
        }
        {data.type === EXPORT_TYPE.PACKING && data.reference_type.includes(REFERENCE_TYPE.REFERENCE_TYPE_PACKING) &&
            <ListExportPackingRefByPackingBill checkValidateCallBack={porps.checkValidateCallBack} />
        }
        {(data.type === EXPORT_TYPE.OTHER || data.type === EXPORT_TYPE.FIX_OTHER) &&
            <ListExportProductFixOther checkValidateCallBack={porps.checkValidateCallBack} />
        }
        {data.type == undefined &&
            <div className="w-full h-[250px] space-y-2 flex flex-col justify-center items-center">
                <IconBase icon="product" size={80} color={Colors.gray[300]} />
                <span className="text-lmd text-gray-300 mb-[6px]">{t('not_product_yet')}</span>
            </div>}
    </div>
})