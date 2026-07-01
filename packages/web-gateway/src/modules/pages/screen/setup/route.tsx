import { observer } from "mobx-react"
import { Route, Routes } from "react-router-dom"
import { DetailProductScreen } from "../../containers/setup/detail-product/detail-product"
import { BuyProductScreen } from "./buy-product"
import { CheckoutSuccessScreen } from "./checkout-success"
import { SetupScreen } from "./setup"

export const RouteSetup = observer(() => {
    return <Routes>
        <Route path='/' >
            <Route index element={<SetupScreen />} />
            <Route path=':id/*'>
                <Route index element={<DetailProductScreen />} />
                <Route path="buy/*">
                    <Route path=":idPack" element={<BuyProductScreen />} />
                </Route>
                <Route path="success/*">
                    <Route path=":idPack" element={<CheckoutSuccessScreen />} />
                </Route>
            </Route>
        </Route>
    </Routes>
})

