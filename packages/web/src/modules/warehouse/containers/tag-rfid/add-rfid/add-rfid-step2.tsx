import { observer } from "mobx-react";
import { ProcessStep2 } from "src/modules/warehouse/components/rfid/add-rfid/process-step2";
import { AddListTagRFIDStep2 } from "./add-list-tag-rfid-step2";

export const AddRFIDStep2 = observer(() => {
    return <div className="flex flex-col">
        <ProcessStep2 />
        <AddListTagRFIDStep2 />
    </div>
})