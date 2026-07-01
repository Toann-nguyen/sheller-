import { observer } from "mobx-react";
import { BuyerForOption } from "./buyer-for-option";
import { BuyerInformation } from "./buyer-information";

export const InformationOrder = observer(() => {
    
    return <div className="w-full flex flex-row border-b">
        <BuyerInformation />
        <BuyerForOption />
    </div>
})