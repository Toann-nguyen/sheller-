import { useDetailExportContext } from "core-modules";
import { EXPORT_TYPE, EXPORT_TYPE_OPTION } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { DetailOptionOfCustomer } from "./detail-export-option-of-purpose/detail-option-of-customer";
import { DetailOptionToFix } from "./detail-export-option-of-purpose/detail-option-of-fix";
import { DetailOptionToOther } from "./detail-export-option-of-purpose/detail-option-of-other";
import { DetailOptionToPacking } from "./detail-export-option-of-purpose/detail-option-of-packing";
import { DetailOptionOfShipping } from "./detail-export-option-of-purpose/detail-option-of-shipping";
import { DetailOptionOfTransition } from "./detail-export-option-of-purpose/detail-option-of-transition";


interface Iprop {
}

export const DetailOptionOfPurpose = observer((props: Iprop) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { detail } = useDetailExportContext()

    return (
        <div className="basis-1/3">
            {detail.option_type === EXPORT_TYPE_OPTION.CUSTOMER &&
                <DetailOptionOfCustomer />
            }
            {detail.option_type === EXPORT_TYPE_OPTION.SHIPPING &&
                <DetailOptionOfShipping/>
            }
            {detail.type === EXPORT_TYPE.TRANSITION &&
                <DetailOptionOfTransition />
            }
            {detail.type === EXPORT_TYPE.PACKING &&
                <DetailOptionToPacking />
            }
            {detail.type === EXPORT_TYPE.FIX_OTHER &&
                <DetailOptionToFix />
            }
            {detail.type === EXPORT_TYPE.OTHER &&
                <DetailOptionToOther />
            }
        </div >
    )
})