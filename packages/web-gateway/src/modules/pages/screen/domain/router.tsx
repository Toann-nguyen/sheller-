import { observer } from "mobx-react"
import { Route, Routes } from "react-router-dom"
import { DomainManagerScreen } from "./domain-manage"



export const DomainManagerRoute = observer(() => {
    return <Routes>
        <Route path='/' element={<DomainManagerScreen />} />
    </Routes>
})
