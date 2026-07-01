import { CameraAIListPeopleProvider } from "core-modules"
import { observer } from "mobx-react"
import { HeaderCameraAI } from "../containers/camera-ai/header-camera-ai"
import { ListStore } from "../containers/camera-ai/list-store"

export const CameraAIScreen = observer(() => {
    return <CameraAIListPeopleProvider>
        <div className="w-full h-full overflow-y-auto">
            <HeaderCameraAI />
            <ListStore />
        </div>
    </CameraAIListPeopleProvider>
})