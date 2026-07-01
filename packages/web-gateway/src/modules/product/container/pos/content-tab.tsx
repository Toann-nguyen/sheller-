import { SolutionTabProductSocialHubContainer } from "../social/solution-product-social-hub"
import { FeatureTabProductPOS } from "./feature-prod-POS"
import { Suitable2ProdPOS } from "./suitable2-prod-POS"
import { ValueForCustomersPOS } from "./value-customer-POS"

export const ContentTabsProductPOS = () => {
    return <div className="w-full flex flex-col p-0 bg-white justify-center items-center">
        <ValueForCustomersPOS/>
        <FeatureTabProductPOS/>
        <Suitable2ProdPOS/>
        <SolutionTabProductSocialHubContainer />
    </div>
}
