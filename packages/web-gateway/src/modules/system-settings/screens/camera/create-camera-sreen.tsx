import { observer } from "mobx-react"
import { CreateCameraContextProvider, useCreateCameraContext } from "src/context/systerm/camera/create-camera-context"
import { STEP_CAMERA } from "src/model/camera-model"
import { AddCameraStep1 } from "../../containers/camera/create/add-camera-step1"
import { MaskStep4 } from "../../containers/camera/create/mask-step4"
import { SelectAddressStep2 } from "../../containers/camera/create/select-address-step2"
import { SetCoordinateStep3 } from "../../containers/camera/create/set-coordinate-step3"
import { StepsContainer } from "../../containers/camera/create/steps"

export const CreateCameraScreen = observer(() => {
    return <CreateCameraContextProvider>
        <CreateCameraContainer />
    </CreateCameraContextProvider>
})

const CreateCameraContainer = observer(() => {
    const { data } = useCreateCameraContext();
    return <div className=" w-full max-w-[1200px]">
        <StepsContainer />
        {data.step == STEP_CAMERA.ADD_CAMERA_STEP1 && <AddCameraStep1 />}
        {data.step == STEP_CAMERA.SELECT_ADDRESS_STEP2 && <SelectAddressStep2 />}
        {data.step == STEP_CAMERA.SET_COORDINATES_STEP3 && <SetCoordinateStep3 />}
        {data.step == STEP_CAMERA.MASK_STEP4 && <MaskStep4 />}

    </div>
})