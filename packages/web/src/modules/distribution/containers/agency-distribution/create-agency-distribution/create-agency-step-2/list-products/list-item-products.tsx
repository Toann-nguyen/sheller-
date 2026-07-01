import { DISTRIBUTION_PRODUCTS_TYPE } from "core-model"
import { ProductListingsContext, ProductListingsProvider } from "core-modules"
import { observer } from "mobx-react"
import { useTranslation } from "react-i18next"
import { HeaderProducts } from "./header-products"
import { ListProductContainer } from "./list-product"

interface IProps {
    type?: DISTRIBUTION_PRODUCTS_TYPE
}

export const ListItemProducts = observer(({
    type
}: IProps) => {
    const [t] = useTranslation('distribution-agency')
    return (
        <>   
            <ProductListingsProvider has_price={1}>
                <HeaderProducts contextProduct={ProductListingsContext} />
                <ListProductContainer contextProduct={ProductListingsContext} />
            </ProductListingsProvider>
        </>
    )
})