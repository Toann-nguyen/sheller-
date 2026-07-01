import { observer } from "mobx-react"
import { Route, Routes } from "react-router-dom"
import { FeePaymentScreen } from "./fee-payment"



export const FeePaymentRoute = observer(() => {
    return <Routes>
        <Route path='/' element={<FeePaymentScreen />} />
    </Routes>
})
