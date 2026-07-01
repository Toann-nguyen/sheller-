import { observer } from "mobx-react"
import { Route, Routes } from "react-router-dom"
import { BuyUpgradeProductScreen } from "./buy-upgrade-product"
import { CheckoutSuccessUpgradeScreen } from "./checkout-success-upgrade"
import { PurchasedProductScreen } from "./purchased-product"
import { UpgradeProductScreen } from "./upgrade-product-screen"

export const PurchasedProductRoute = observer(() => {
    return <Routes>
        <Route path='/' element={<PurchasedProductScreen />} />
        <Route path="upgrade/*">
            <Route path=":id/*">
                <Route index element={<UpgradeProductScreen />} />
                <Route path="buy/*">
                    <Route path=":idPack/*">
                        <Route index element={<BuyUpgradeProductScreen />} />
                        <Route path='success' element={<CheckoutSuccessUpgradeScreen />} />
                    </Route>
                </Route>
            </Route>
        </Route>
    </Routes>
})
