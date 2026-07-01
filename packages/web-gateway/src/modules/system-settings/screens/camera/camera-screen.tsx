import { observer } from "mobx-react"
import { useTranslation } from "react-i18next"
import { CameraSystemContextProvider } from "src/context/systerm/camera/camera-system-context"
import { HeaderCamera } from "../../containers/camera/list/header"
import { ListCameraContainer } from "../../containers/camera/list/list-camera"



export const CameraScreen = observer(() => {
    return <CameraSystemContextProvider>
        <CameraContainer />
    </CameraSystemContextProvider>

})

const CameraContainer = observer(() => {
    const [t, i18n, ready] = useTranslation("camera");

    return <div className=" max-w-[1200px] w-full h-full ">
        <HeaderCamera />
        <ListCameraContainer />
    </div>
})