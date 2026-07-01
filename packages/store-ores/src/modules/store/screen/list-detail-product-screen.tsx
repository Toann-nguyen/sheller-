import { observer } from "mobx-react"
import { ListProductsContextProvider } from "src/context/list-product-context"
import { BannerProductsListStore } from "../container/view-all-products/banner-products"
import { ClassifyProductsStore } from "../container/view-all-products/classify"
import { FilterProductStore } from "../container/view-all-products/filter"
import { ViewAllListProductStore } from "../container/view-all-products/list-products"
import { TrademarkProducts } from "../container/view-all-products/trademark-products"


export const ListDetailProductScreen = () => {

    return <ListProductsContextProvider>
        <ListDetailContainer />
    </ListProductsContextProvider>

}

export const ListDetailContainer = observer(() => {

    return <div className=" w-full">
        <BannerProductsListStore />
        <TrademarkProducts />
        <ClassifyProductsStore />
        <FilterProductStore />
        <ViewAllListProductStore />
    </div>
})