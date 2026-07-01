import { observer } from "mobx-react"
import { IItemSort } from "web-container"
import { FilterAdvance } from "./filter/filter-advance"
import { FilterTollForItemWaitingPick } from "./filter/filter-package-calling-progress"
import { PackageCallAutoScreenHeader } from "./header"
import { ListPackageShipping } from "./list-scroll-item/list-package-shipping"

interface Iprops {
    dataSort: IItemSort[]
    context?: any
}

export const ListPackageQuotingAutomation = observer(({ dataSort, context }: Iprops) => {
    return (
        <div className="w-full h-full flex flex-col">
            <PackageCallAutoScreenHeader
                context={context}
            />
            <FilterAdvance
                dataSort={dataSort}
                context={context}
            />
            <FilterTollForItemWaitingPick
                context={context}
            />
            <ListPackageShipping
                context={context}
            />
        </div>
    )
})