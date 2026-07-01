import { useCreateExportWarehousesContext } from "core-modules";
import { EXPORT_TYPE, EXPORT_TYPE_OPTION } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { OptionOfCustomer } from "./option-of-customer";
import { OptionOfExportToOther } from "./option-of-export-other";
import { OptionOfExportToFix } from "./option-of-export-to-fix";
import { OptionOfExportToPack } from "./option-of-export-to-pack";
import { OptionOfShipping } from "./option-of-shipping";
import { OptionOfTransition } from "./option-of-transition";

interface Iprop {
    checkValidateCallBack?: (calback: () => Promise<boolean>) => void;
    clearErrorCallBack?: boolean;
}

export const OptionOfPurpose = observer((props: Iprop) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { data } = useCreateExportWarehousesContext();
    return (
        <div className="basis-1/3">
            {data.type == EXPORT_TYPE.CUSTOMER && data.option_type === EXPORT_TYPE_OPTION.CUSTOMER &&
                <OptionOfCustomer checkValidateCallBack={props.checkValidateCallBack} />
            }
            {data.type == EXPORT_TYPE.CUSTOMER && data.option_type === EXPORT_TYPE_OPTION.SHIPPING &&
                <OptionOfShipping checkValidateCallBack={props.checkValidateCallBack} clearErrorCallBack={props.clearErrorCallBack} />
            }
            {data.type === EXPORT_TYPE.TRANSITION &&
                <OptionOfTransition checkValidateCallBack={props.checkValidateCallBack} clearErrorCallBack={props.clearErrorCallBack} />
            }
            {data.type === EXPORT_TYPE.PACKING &&
                <OptionOfExportToPack checkValidateCallBack={props.checkValidateCallBack} clearErrorCallBack={props.clearErrorCallBack} />
            }
            {data.type === EXPORT_TYPE.FIX_OTHER &&
                <OptionOfExportToFix checkValidateCallBack={props.checkValidateCallBack} clearErrorCallBack={props.clearErrorCallBack} />
            }
            {data.type === EXPORT_TYPE.OTHER &&
                <OptionOfExportToOther checkValidateCallBack={props.checkValidateCallBack} clearErrorCallBack={props.clearErrorCallBack} />
            }
        </div >
    )
})