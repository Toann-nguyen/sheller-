import { observer } from "mobx-react";
import { DeliveryReceiveLocation } from "./delivery_receive_location";

interface Iprops {
    checkValidateCallBack?: (calback: () => Promise<boolean>) => void;
    clearErrorCallBack?: boolean;
}

export const PurposeImportDefault = observer((porps: Iprops) => {
    return <div className="px-3">
        <DeliveryReceiveLocation checkValidateCallBack={porps.checkValidateCallBack} clearErrorCallBack={porps.clearErrorCallBack} />
    </div>
})