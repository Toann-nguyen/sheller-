import { FeatureTabProductTelesale } from "./feature-product-telesale"
import { Suitable2ProdTelesale } from "./suitable2-prod-telesale"
import { ValueForCustomersTelesale } from "./value-for-customer-telesale"


export const ContentTabsProductTelesale = () => {

    return <div className="w-full flex flex-col p-0 bg-white justify-center items-center">
        <ValueForCustomersTelesale />
        <FeatureTabProductTelesale />
        {/* <SalientFeaturesTelesale/> */}
        <Suitable2ProdTelesale />
        {/* <SuitableProductsTelesale/> */}
    </div>
}
