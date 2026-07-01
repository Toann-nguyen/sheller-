import { observer } from "mobx-react"
import { Route, Routes } from "react-router-dom"
import { BusinessTypeContextProvider } from "src/context/auth/type-business-context"
import { SelectTagsContainer } from "./screens/tags"
import { SelectTaxContainer } from "./screens/tax"
import { SelectTypeContainer } from "./screens/type-business"

export const TypeBusinessRoute = observer(() => {
    return (
        <BusinessTypeContextProvider>
            <Routes>
                <Route path="/type_bussiness" element={<SelectTypeContainer />}> </Route>
                <Route path="/tax" element={<SelectTaxContainer />}> </Route>
                <Route path="/tags" element={<SelectTagsContainer />}> </Route>
            </Routes>
        </BusinessTypeContextProvider>
    )
})