import { useCreateRFIDContext } from "core-modules";
import { AddRFIDStep } from "core/src/based/servers/params/create-rfid.param";
import { observer } from "mobx-react";
import { CodeStepAddRFID } from "src/modules/warehouse/components/rfid/add-rfid/code-step-add-rfid";
import { FooterAddRFID } from "src/modules/warehouse/components/rfid/add-rfid/footer-add-rfid";
import { HeaderAddRFID } from "src/modules/warehouse/components/rfid/add-rfid/header-add-rfid";
import { AddRFIDStep1 } from "./add-rfid-step1";
import { AddRFIDStep2 } from "./add-rfid-step2";
import { AddRFIDStep3 } from "./add-rfid-step3";

export const AddRFIDContainer = observer(() => {
    const { data } = useCreateRFIDContext();
    
    return <div className="flex flex-col">
        <HeaderAddRFID />
        <CodeStepAddRFID />
        {data.step == AddRFIDStep.ADD &&
            <AddRFIDStep1 />
        }
        {data.step == AddRFIDStep.CHECK &&
            <AddRFIDStep2 />
        }
        {data.step == AddRFIDStep.SUCCESS &&
            <AddRFIDStep3 />
        }
        <FooterAddRFID />
    </div>
})