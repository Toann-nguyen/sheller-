import { observer } from "mobx-react";
import { InformationAddRFID } from "src/modules/warehouse/components/rfid/add-rfid/information-add-rfid";
import { AddListTagRFID } from "./add-list-tag-rfid";

export const AddRFIDStep1 = observer(() => {
    return <div className="flex flex-col">
        <InformationAddRFID />
        <AddListTagRFID />
    </div>
})