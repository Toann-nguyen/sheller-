import { observer } from "mobx-react";
import { CustomerDetailContent } from "./customer-detail-content";
import { CustomerDetailInformation } from "./customer-detail-information";

export const CustomerDetailContainer = observer(() => {

    return (
        <div className="flex flex-row w-full h-full">
            <CustomerDetailInformation />
            <CustomerDetailContent />
        </div>
    );
})
