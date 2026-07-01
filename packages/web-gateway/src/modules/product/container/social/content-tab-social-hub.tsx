import { FeatureTabProductSocialHub } from "./feature-product-social-hub"
import { SolutionTabProductSocialHubContainer } from "./solution-product-social-hub"
import { SuitableProductsSocialHub } from "./suitable-product-social-hub"
import { ValueForCustomersSocialHub } from "./value-for-customer-social-hub"


export const ContentProductSocialHub = () => {
    
    return <div className="w-full flex flex-col p-0 bg-white justify-center items-center">
        <ValueForCustomersSocialHub/>
        <FeatureTabProductSocialHub/>
        <SuitableProductsSocialHub/>
        <SolutionTabProductSocialHubContainer/>
        {/* <FooterHomeContainer/> */}
    </div>
}
