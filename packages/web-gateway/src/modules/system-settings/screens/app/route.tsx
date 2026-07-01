import { observer } from "mobx-react"
import { Route, Routes } from "react-router-dom"
import { AppScreen } from "./app-screen"
import { CreateAppScreen } from "./create-app-screen"

export const AppRoutes = observer(() => {
    return (
        <Routes>
            <Route path="/" element={<AppScreen />}> </Route>
            <Route path="/create" element={<CreateAppScreen />}> </Route>
        </Routes>
    )
})