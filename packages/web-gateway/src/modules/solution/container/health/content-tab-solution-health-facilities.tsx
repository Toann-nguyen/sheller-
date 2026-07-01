import { Part5Container } from "../../../home/containers/home-public/content-home-public/list-part-content/part5/part5"
import { FeatureTabSolutionMedical } from "./feature-solution-medical"
import { SuitableSolutionHealthFac } from "./suitable-solution-health-fac"
import { ValueForSolutionHealthFac } from "./value-solution-health-fac"


export const ContentTabSolutionHealthFac = () => {
    return <div className="w-full flex flex-col p-0 bg-white justify-center items-center">
        <ValueForSolutionHealthFac />
        <FeatureTabSolutionMedical/>
        <Part5Container />
        <SuitableSolutionHealthFac />
    </div>
}
