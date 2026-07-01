import { observer } from "mobx-react"
import { CreateAppContextProvider, useCreateAppContext } from "src/context/systerm/app/create-app-context"
import { STEP_APPLICATION } from "src/model/app-model"
import { ConfigStep4Container } from "../../containers/apps/create/config-step4"
import { EnvironmentStep2Container } from "../../containers/apps/create/environment-step2"
import { InputDevicersStep3Container } from "../../containers/apps/create/input-devicers-step3"
import { StepsAppContainer } from "../../containers/apps/create/steps-app"
import { TypeAppStep1Container } from "../../containers/apps/create/type-app-step1"

export const CreateAppScreen = observer(() => {
    return <CreateAppContextProvider>
        <CreateAppCotainer />
    </CreateAppContextProvider>
})

const CreateAppCotainer = observer(() => {
    const { data } = useCreateAppContext()
    return <div className=" w-full max-w-[1200px]">
        <StepsAppContainer />
        {data.step === STEP_APPLICATION.TYPE_APP_STEP1 && <TypeAppStep1Container />}
        {data.step === STEP_APPLICATION.ENVIRONMENT_STEP2 && <EnvironmentStep2Container />}
        {data.step === STEP_APPLICATION.INPUT_DEVICERS_STEP3 && <InputDevicersStep3Container />}
        {data.step === STEP_APPLICATION.CONFIG_STEP4 && <ConfigStep4Container />}

    </div>
})