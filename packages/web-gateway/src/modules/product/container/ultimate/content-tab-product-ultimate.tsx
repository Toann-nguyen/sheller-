import { SolutionOresForYou } from "src/modules/home/containers/home-public/content-home-public/list-part-content/part2"
import { FeatureTabProductUltimate } from "./feature-product-ultimate"
import { Suitable2ProdUltimate } from "./suitable2-prod-ultimate"
import { ValueForCustomers } from "./value-for-customers"

export const ContentTabsProductUltimate = () => {
    return <div className="w-full flex flex-col p-0 bg-white justify-center items-center">
        <ValueForCustomers />
        <FeatureTabProductUltimate />
        <Suitable2ProdUltimate />
        <SolutionOresForYou />
        {/* <SolutionTabProductSocialHubContainer /> */}
    </div>
}
