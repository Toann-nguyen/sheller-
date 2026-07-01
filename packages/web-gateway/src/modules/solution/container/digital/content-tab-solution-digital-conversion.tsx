import { Part5Container } from "../../../home/containers/home-public/content-home-public/list-part-content/part5/part5"
import { FeatureTabSolutionDigital } from "./feature-solution-digital"
import { MeanForSolutionDigital } from "./mean-solution-digital"
import { SuitableSolutionDigitalConversion } from "./suitable-tab-digital"



export const ContentTabSolutionDigiTalConversion = () => {
    return <div className="w-full flex flex-col p-0 bg-white justify-center items-center">
        <MeanForSolutionDigital/>
        <FeatureTabSolutionDigital/>
        <Part5Container/>
        <SuitableSolutionDigitalConversion/>
    </div>
}
