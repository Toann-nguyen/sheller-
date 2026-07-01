import { FeatureTabSolutionEduOveview } from "./feature-solution-eduview"
import { SuitableSolutionEduOveview } from "./suitable-solution-eduview"


export const ContentTabSolutionEduView = () => {
    return <div className="w-full flex flex-col p-0 bg-white justify-center items-center">
        <SuitableSolutionEduOveview/>
        <FeatureTabSolutionEduOveview/>
    </div>
}
