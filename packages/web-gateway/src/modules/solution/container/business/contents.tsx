import { Part5Container } from "../../../home/containers/home-public/content-home-public/list-part-content/part5/part5"
import { FeatureTabSolutionBusiness } from "./feature"
import { ValueForSolutionBusiness } from "./value-solution"

export const ContentsSolutionBusiness = () => {
    return <div className="w-full flex flex-col p-0 bg-white justify-center items-center">
        <ValueForSolutionBusiness />
        <FeatureTabSolutionBusiness />
        <Part5Container />
    </div>
}