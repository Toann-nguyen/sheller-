import { FeatureTabProductCenter } from "./feature-product-center"
import { SuitableProductsCenterContainer } from "./suitable-product-center"
import { ValueForCustomersCenter } from "./value-customer-center"


export const ContentTabsProductCenter = () => {
    return <div className="w-full flex flex-col p-0 bg-white justify-center items-center">
        <ValueForCustomersCenter />
        <FeatureTabProductCenter />
        <SuitableProductsCenterContainer />
        {/* <SalientFeaturesCenter /> */}
        {/* <SuitableProductsCenter /> */}
        {/* <FooterHomeContainer /> */}
        {/* <FooterBlackHomeContainer/> */}
    </div>
}
