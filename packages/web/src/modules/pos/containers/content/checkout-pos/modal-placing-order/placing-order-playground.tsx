import { observer } from "mobx-react"
import { CreateOrderProcedure } from "./create-order-procedure"
import { ListProductOrder } from "./list-product-order"

export const PlacingOrderPlayground = observer(() => {
    return (
        <div className="w-full flex flex-row">
            <ListProductOrder />
            <CreateOrderProcedure />
        </div>
    )
})
