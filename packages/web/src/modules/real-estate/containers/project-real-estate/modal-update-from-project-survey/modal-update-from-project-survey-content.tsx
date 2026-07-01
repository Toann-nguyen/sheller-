import { observer } from "mobx-react";
import { useState } from "react";
import { ContentUpdateFromSurveyStep1 } from "./step/content-update-from-survey-step1";

export const ModalUpdateFromProjectSurveyContent = observer(() => {
    const [step, setStep] = useState(1)
    return <div>
        {step === 1 && <ContentUpdateFromSurveyStep1 />}
    </div>
})