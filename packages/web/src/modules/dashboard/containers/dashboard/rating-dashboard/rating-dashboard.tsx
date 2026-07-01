import { observer } from "mobx-react"
import { DVVCUseMostDashboard } from "./DVVC-use-most-dashboard"
import { HandOverRatingDashboard } from "./handover-rating-dashboard"
import { RatingEmployeeDashboard } from "./rating-employee-dashboard"

export const ContentRatingDashBoard = observer(() => {
    return <div className="w-full flex-none flex flex-row gap-x-3">
        <HandOverRatingDashboard />
        <RatingEmployeeDashboard />
        <DVVCUseMostDashboard />
    </div>
})