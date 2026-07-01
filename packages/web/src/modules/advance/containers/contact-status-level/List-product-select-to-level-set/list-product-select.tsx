import { ProductInLevelSetsContext, ProductInLevelSetsProvider } from "core-modules"
import { observer } from "mobx-react"
import { ListScrollProduct } from "./list-scroll-product"
import { SearchingToolBar } from "./searching-toolbar"

interface Iprops {
}

export const ListProductAddToLevelSet = observer(({ }: Iprops) => {

    return (
        <ProductInLevelSetsProvider >
            <div className="w-full h-full flex flex-col">
                <SearchingToolBar context={ProductInLevelSetsContext} />
                <ListScrollProduct context={ProductInLevelSetsContext} />
            </div>
        </ProductInLevelSetsProvider>
    )
})