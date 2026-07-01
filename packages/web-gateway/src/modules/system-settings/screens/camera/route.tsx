import { observer } from "mobx-react"
import { Route, Routes } from "react-router-dom"
import { CameraScreen } from "./camera-screen"
import { CreateCameraScreen } from "./create-camera-sreen"

export const CameraRoutes = observer(() => {
    return (
        <Routes>
            <Route path="/" element={<CameraScreen />}> </Route>
            <Route path="/create" element={<CreateCameraScreen />}> </Route>
        </Routes>
    )
})