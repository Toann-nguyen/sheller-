import { observer } from "mobx-react"
import { Route, Routes } from "react-router-dom"
import { DomainManagerRoute } from "./screen/domain/router"
import { FeePaymentRoute } from "./screen/fee-payment/route"
import { PurchasedProductRoute } from "./screen/purchased-product/route"
import { RouteSetup } from "./screen/setup/route"

export const PagesRoute = observer(() => {
    return <Routes>
        <Route path="setup/*" element={<RouteSetup />}> </Route>
        <Route path="purchased/*" element={<PurchasedProductRoute />}> </Route>
        <Route path="fee/*" element={<FeePaymentRoute />}> </Route>
        <Route path="domain/*" element={<DomainManagerRoute />}> </Route>
    </Routes>
});

