import { observer } from "mobx-react"
import { Route, Routes } from "react-router-dom"
import { MicrophoneScreen } from "./microphone-screen"

export const MicrophoneRoutes = observer(() => {
    return (
        <Routes>
            <Route path="/" element={<MicrophoneScreen />}> </Route>
        </Routes>
    )
})