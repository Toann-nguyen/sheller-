import { observer } from "mobx-react"
import { ListPurchasedContextProvider } from "src/context/purchased/list-purchased-context"
import { PurchasedProductContainer } from "../../containers/purchased-product/purchased"

export const PurchasedProductScreen = observer(() => {
    return <ListPurchasedContextProvider>
        <PurchasedProductContainer />
    </ListPurchasedContextProvider>

})