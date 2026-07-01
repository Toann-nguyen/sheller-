import { Part5Container } from "../../../home/containers/home-public/content-home-public/list-part-content/part5/part5"
import { FeatureTabSolutionDistribution } from "./feature-tab-solution-distribution"
import { SuitableSolutionDistribution } from "./suitable-tab-distribution"
import { ValueForCustomersDistribution } from "./value-customer-solution-distribution"



export const ContentTabSolutionDistribution = () => {
    return <div className="w-full flex flex-col p-0 bg-white justify-center items-center">
        <ValueForCustomersDistribution/>
        <FeatureTabSolutionDistribution/>
        <Part5Container/>
        <SuitableSolutionDistribution/>
    </div>
}
